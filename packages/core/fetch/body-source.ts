/** A body read once, a chunk at a time, without needing the runtime to have streams. */
export abstract class BodySource {
	/** Resolves with null at the end. Reads don't overlap. */
	abstract read(): Promise<Uint8Array<ArrayBuffer> | null>;
	abstract cancel(reason?: any): void;
}

export function isReadableStream(value: any): value is ReadableStream<Uint8Array<ArrayBuffer>> {
	// Any polyfill can provide streams, so no class identity is shared.
	return typeof value?.getReader === 'function' && typeof value.cancel === 'function';
}

function toBytes(chunk: any): Uint8Array<ArrayBuffer> {
	if (ArrayBuffer.isView(chunk)) {
		return new Uint8Array(chunk.buffer as ArrayBuffer, chunk.byteOffset, chunk.byteLength);
	}
	if (chunk instanceof ArrayBuffer) {
		return new Uint8Array(chunk);
	}
	throw new TypeError('A body stream may only contain Uint8Array chunks');
}

export class BytesSource extends BodySource {
	constructor(private bytes: Uint8Array<ArrayBuffer> | null) {
		super();
	}

	async read(): Promise<Uint8Array<ArrayBuffer> | null> {
		const bytes = this.bytes;
		this.bytes = null;

		return bytes;
	}

	cancel(): void {
		this.bytes = null;
	}
}

export class StreamSource extends BodySource {
	private reader: ReadableStreamDefaultReader<Uint8Array<ArrayBuffer>>;

	constructor(stream: ReadableStream<Uint8Array<ArrayBuffer>>) {
		super();
		this.reader = stream.getReader();
	}

	async read(): Promise<Uint8Array<ArrayBuffer> | null> {
		const { done, value } = await this.reader.read();
		if (done) {
			return null;
		}

		try {
			return toBytes(value);
		} catch (error) {
			this.cancel(error);
			throw error;
		}
	}

	cancel(reason?: any): void {
		this.reader.cancel(reason).catch(() => {});
	}
}

/** Reads another source ahead of its reader, up to a limit, so that small bodies finish on their own. */
export class ReadAheadSource extends BodySource {
	private chunks: Uint8Array<ArrayBuffer>[] = [];
	private bufferedLength = 0;
	private isFilling = false;
	private isEnded = false;
	private failure: { error: any };
	private waiter: { resolve: (chunk: Uint8Array<ArrayBuffer> | null) => void; reject: (error: any) => void };

	constructor(
		private source: { read(): Promise<Uint8Array<ArrayBuffer> | null>; abort(): void },
		private limit: number,
		private onEnd: () => void,
	) {
		super();
		this.fill();
	}

	read(): Promise<Uint8Array<ArrayBuffer> | null> {
		return new Promise((resolve, reject) => {
			this.waiter = { resolve, reject };
			this.deliver();
			this.fill();
		});
	}

	cancel(): void {
		if (!this.isEnded) {
			this.source.abort();
		}
		this.chunks = [];
		this.end();
	}

	fail(error: any): void {
		if (!this.failure && !this.isEnded) {
			this.failure = { error };
			this.chunks = [];
			this.end();
		}
	}

	private end(): void {
		if (!this.isEnded) {
			this.isEnded = true;
			this.onEnd();
		}
		this.deliver();
	}

	private async fill(): Promise<void> {
		if (this.isFilling) {
			return;
		}

		this.isFilling = true;
		try {
			while (!this.isEnded && this.bufferedLength < this.limit) {
				const chunk = await this.source.read();
				if (this.isEnded) {
					break;
				}
				if (!chunk) {
					this.end();
					break;
				}
				this.chunks.push(chunk);
				this.bufferedLength += chunk.byteLength;
				this.deliver();
			}
		} catch (error) {
			this.fail(error);
		} finally {
			this.isFilling = false;
		}
	}

	private deliver(): void {
		const waiter = this.waiter;
		if (!waiter) {
			return;
		}

		if (this.failure) {
			this.waiter = null;
			waiter.reject(this.failure.error);
		} else if (this.chunks.length > 0) {
			this.waiter = null;
			const chunk = this.chunks.shift();
			this.bufferedLength -= chunk.byteLength;
			waiter.resolve(chunk);
		} else if (this.isEnded) {
			this.waiter = null;
			waiter.resolve(null);
		}
	}
}

class TeeBranch extends BodySource {
	readonly chunks: Uint8Array<ArrayBuffer>[] = [];
	isCanceled = false;

	constructor(private tee: Tee) {
		super();
	}

	async read(): Promise<Uint8Array<ArrayBuffer> | null> {
		while (this.chunks.length === 0) {
			if (this.isCanceled || !(await this.tee.pull())) {
				return this.chunks.shift() ?? null;
			}
		}

		return this.chunks.shift();
	}

	cancel(reason?: any): void {
		this.isCanceled = true;
		this.chunks.length = 0;
		this.tee.onCancel(reason);
	}
}

class Tee {
	readonly branches: [TeeBranch, TeeBranch] = [new TeeBranch(this), new TeeBranch(this)];
	private pending: Promise<boolean>;

	constructor(private source: BodySource) {}

	// Resolves with whether there was another chunk.
	pull(): Promise<boolean> {
		this.pending ??= this.source.read().then((chunk) => {
			if (!chunk) {
				return false;
			}

			this.pending = null;
			const [first, second] = this.branches.filter((branch) => !branch.isCanceled);
			first?.chunks.push(chunk);
			// Each reader may change the bytes that it gets.
			second?.chunks.push(chunk.slice());

			return true;
		});

		return this.pending;
	}

	onCancel(reason?: any): void {
		if (this.branches.every((branch) => branch.isCanceled)) {
			this.source.cancel(reason);
		}
	}
}

export function teeSource(source: BodySource): [BodySource, BodySource] {
	return new Tee(source).branches;
}

export async function readAllBytes(source: BodySource): Promise<Uint8Array<ArrayBuffer>> {
	const chunks: Uint8Array<ArrayBuffer>[] = [];
	let length = 0;
	for (let chunk = await source.read(); chunk; chunk = await source.read()) {
		chunks.push(chunk);
		length += chunk.byteLength;
	}

	const bytes = new Uint8Array(length);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}

	return bytes;
}

/** Wraps a source in the runtime's ReadableStream, reading only on demand. */
export function toReadableStream(source: BodySource, onUse: () => void): ReadableStream<Uint8Array<ArrayBuffer>> {
	return new ReadableStream<Uint8Array<ArrayBuffer>>(
		{
			async pull(controller) {
				onUse();
				let chunk = await source.read();
				while (chunk && chunk.byteLength === 0) {
					chunk = await source.read();
				}
				if (chunk) {
					controller.enqueue(chunk);
				} else {
					controller.close();
				}
			},
			cancel(reason) {
				onUse();
				source.cancel(reason);
			},
		},
		{ highWaterMark: 0 },
	);
}

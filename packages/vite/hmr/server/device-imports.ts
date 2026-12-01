import type { IncomingMessage, ServerResponse } from 'node:http';
import { initSync, parse } from 'es-module-lexer';
import { isBuiltinModuleId } from '../../helpers/builtin-modules.js';

const ID_PREFIX = '/@id/';

/**
 * Turns a runtime builtin (`ns:module`), which Vite's import analysis serves as
 * `/@id/ns:module`, back into the builtin specifier the device runtime resolves
 * itself. Every other specifier stays as Vite wrote it: the runtime resolves it
 * against the importing module's URL, as a browser does.
 */
export function rewriteDeviceImports(code: string): string {
	if (!code.includes(ID_PREFIX)) return code;
	initSync();
	let imports: ReturnType<typeof parse>[0];
	try {
		[imports] = parse(code);
	} catch {
		return code;
	}
	let last = 0;
	let out = '';
	for (const imp of imports) {
		if (!imp.n?.startsWith(ID_PREFIX)) continue;
		const builtin = imp.n.slice(ID_PREFIX.length).split('?', 1)[0];
		if (!isBuiltinModuleId(builtin)) continue;
		const dynamic = imp.d > -1;
		const quote = dynamic ? code[imp.s] : '';
		if (dynamic && quote !== '"' && quote !== "'") continue;
		const start = dynamic ? imp.s + 1 : imp.s;
		const end = dynamic ? imp.e - 1 : imp.e;
		if (code[start] !== '/') continue;
		out += code.slice(last, start) + builtin;
		last = end;
	}
	return last === 0 ? code : out + code.slice(last);
}

const jsContentTypeRE = /\bjavascript\b/i;

function isRewritableResponse(req: IncomingMessage, res: ServerResponse): boolean {
	if (req.method !== 'GET' || res.headersSent) return false;
	if (res.statusCode < 200 || res.statusCode >= 300) return false;
	return jsContentTypeRE.test(String(res.getHeader('content-type') ?? ''));
}

function toBuffer(chunk: unknown, encoding: unknown): Buffer {
	if (Buffer.isBuffer(chunk)) return chunk;
	if (chunk instanceof Uint8Array) return Buffer.from(chunk);
	return Buffer.from(String(chunk), typeof encoding === 'string' ? (encoding as BufferEncoding) : 'utf8');
}

/**
 * Applies {@link rewriteDeviceImports} to the body of a 2xx JavaScript
 * response, whichever middleware answers it.
 */
export function rewriteDeviceImportsInResponse(req: IncomingMessage, res: ServerResponse, isOptimizedDepUrl: (url: string) => boolean = () => false): void {
	const write = res.write;
	const end = res.end;
	// undefined: undecided until the first write/end, when status and headers are final.
	let chunks: Buffer[] | null | undefined;
	const buffer = () => {
		if (chunks === undefined) chunks = isRewritableResponse(req, res) ? [] : null;
		return chunks;
	};

	res.write = function (this: ServerResponse, ...args: unknown[]) {
		const [chunk, encoding, callback] = args;
		const target = buffer();
		if (!target) return (write as Function).apply(this, args);
		if (chunk != null) target.push(toBuffer(chunk, encoding));
		const done = typeof encoding === 'function' ? encoding : callback;
		if (typeof done === 'function') process.nextTick(done as () => void);
		return true;
	} as ServerResponse['write'];

	res.end = function (this: ServerResponse, ...args: unknown[]) {
		const [chunk, encoding, callback] = args;
		const target = buffer();
		if (!target) return (end as Function).apply(this, args);
		if (chunk != null && typeof chunk !== 'function') target.push(toBuffer(chunk, encoding));
		const done = [chunk, encoding, callback].find((arg) => typeof arg === 'function');
		const original = Buffer.concat(target);
		let body = original;
		if (original.length) {
			const code = original.toString('utf8');
			const rewritten = rewriteDeviceImports(code);
			if (rewritten !== code) body = Buffer.from(rewritten, 'utf8');
			// Vite marks every `?v=` URL immutable, but only a pre-bundle's bytes are tied to
			// that hash: a served file of an excluded package (a hand edit, patch-package, a
			// relinked build) changes under the same URL, and the device caches across launches.
			if (!isOptimizedDepUrl(req.url ?? '') && /\bimmutable\b/i.test(String(this.getHeader('cache-control') ?? ''))) {
				this.setHeader('Cache-Control', 'no-cache');
			}
		}
		if (body !== original && this.hasHeader('content-length')) this.setHeader('Content-Length', body.length);
		return (end as Function).call(this, body, done);
	} as ServerResponse['end'];
}

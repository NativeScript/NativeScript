import { EventEmitter } from 'node:events';
import { describe, expect, it } from 'vitest';
import { rewriteDeviceImports, rewriteDeviceImportsInResponse } from './device-imports.js';

describe('rewriteDeviceImports', () => {
	it('leaves every specifier but a runtime builtin as Vite wrote it', () => {
		const code = `import { a } from "/src/a.ts";\nexport * from '/src/b.ts';\nimport('/src/lazy.ts?t=1700000000000');\nimport("/@fs/repo/x.js");\nimport('./rel.js');\nimport('//cdn/x.js');\nimport('https://cdn/x.js');\nimport("/@id/some-bare");\nimport(name);\nimport(__vite__injectQuery(u, 'import'));`;
		expect(rewriteDeviceImports(code)).toBe(code);
	});

	it('restores runtime builtins Vite serves under /@id/, static and dynamic', () => {
		const code = `import * as m from "/@id/ns:module";\nexport { x } from '/@id/ns:util';\nconst h = () => import('/@id/ns:module');\nimport "/@id/__x00__virtual:ns-dev-boot";\nimport "/@id/some-bare";\n`;
		expect(rewriteDeviceImports(code)).toBe(`import * as m from "ns:module";\nexport { x } from 'ns:util';\nconst h = () => import('ns:module');\nimport "/@id/__x00__virtual:ns-dev-boot";\nimport "/@id/some-bare";\n`);
	});

	it('handles minified code and returns unparsable code unchanged', () => {
		expect(rewriteDeviceImports(`import"/@id/ns:util";x=()=>import("/@id/ns:module"),y=()=>import("/src/b.js")`)).toBe(`import"ns:util";x=()=>import("ns:module"),y=()=>import("/src/b.js")`);
		const broken = `import('/@id/ns:module'); export {`;
		expect(rewriteDeviceImports(broken)).toBe(broken);
	});
});

class FakeResponse extends EventEmitter {
	statusCode = 200;
	headersSent = false;
	headers: Record<string, unknown> = {};
	body: Buffer[] = [];
	setHeader(name: string, value: unknown) {
		this.headers[name.toLowerCase()] = value;
	}
	getHeader(name: string) {
		return this.headers[name.toLowerCase()];
	}
	hasHeader(name: string) {
		return name.toLowerCase() in this.headers;
	}
	write(chunk: unknown) {
		this.body.push(Buffer.from(chunk as string));
		return true;
	}
	end(chunk?: unknown) {
		if (chunk != null && typeof chunk !== 'function') this.body.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk)));
		return this;
	}
	text() {
		return Buffer.concat(this.body).toString('utf8');
	}
}

function respond(method: string, status: number, contentType: string | undefined, send: (res: FakeResponse) => void, isOptimizedDepUrl?: (url: string) => boolean, url = '/src/a.js') {
	const res = new FakeResponse();
	rewriteDeviceImportsInResponse({ method, url } as any, res as any, isOptimizedDepUrl);
	res.statusCode = status;
	if (contentType) res.setHeader('Content-Type', contentType);
	send(res);
	return res;
}

describe('rewriteDeviceImportsInResponse', () => {
	const module = `import { createRequire } from '/@id/ns:module'; export { createRequire };`;
	const rewritten = `import { createRequire } from 'ns:module'; export { createRequire };`;

	it('rewrites a 2xx JavaScript body and fixes a set Content-Length', () => {
		const res = respond('GET', 200, 'text/javascript', (r) => {
			r.setHeader('Content-Length', Buffer.byteLength(module));
			r.end(module);
		});
		expect(res.text()).toBe(rewritten);
		expect(res.getHeader('content-length')).toBe(Buffer.byteLength(res.text()));
	});

	it('collects written chunks before rewriting', () => {
		const res = respond('GET', 200, 'application/javascript; charset=utf-8', (r) => {
			r.write(module.slice(0, 30));
			r.write(module.slice(30));
			r.end();
		});
		expect(res.text()).toBe(rewritten);
		expect(res.hasHeader('content-length')).toBe(false);
	});

	it("keeps Vite's ETag and immutable for a pre-bundle", () => {
		const res = respond(
			'GET',
			200,
			'text/javascript',
			(r) => {
				r.setHeader('ETag', 'W/"2a-abc"');
				r.setHeader('Cache-Control', 'max-age=31536000,immutable');
				r.end(module);
			},
			(url) => url.startsWith('/node_modules/.vite/deps/'),
			'/node_modules/.vite/deps/pkg.js?v=1',
		);
		expect(res.text()).toBe(rewritten);
		expect(res.getHeader('etag')).toBe('W/"2a-abc"');
		expect(res.getHeader('cache-control')).toBe('max-age=31536000,immutable');
	});

	it('revalidates a versioned file of an excluded package instead of pinning it immutable', () => {
		const res = respond(
			'GET',
			200,
			'text/javascript',
			(r) => {
				r.setHeader('ETag', 'W/"2a-abc"');
				r.setHeader('Cache-Control', 'max-age=31536000,immutable');
				r.end('export const a = 1;');
			},
			(url) => url.startsWith('/node_modules/.vite/deps/'),
			'/node_modules/@valor/nativescript-websockets/websocket.js?v=1',
		);
		expect(res.getHeader('etag')).toBe('W/"2a-abc"');
		expect(res.getHeader('cache-control')).toBe('no-cache');
	});

	it('passes through other content types, statuses, HEAD requests and empty bodies', () => {
		expect(respond('GET', 200, 'text/css', (r) => r.end(module)).text()).toBe(module);
		expect(respond('GET', 404, 'text/javascript', (r) => r.end(module)).text()).toBe(module);
		expect(respond('HEAD', 200, 'text/javascript', (r) => r.end()).text()).toBe('');
		expect(respond('GET', 200, 'text/javascript', (r) => r.end()).text()).toBe('');
		expect(respond('GET', 304, undefined, (r) => r.end()).text()).toBe('');
	});
});

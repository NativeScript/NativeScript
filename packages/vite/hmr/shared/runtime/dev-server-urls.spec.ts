import { describe, expect, it } from 'vitest';
import { devServerWsUrl, importMapOnOrigin } from './dev-server-urls.js';

describe('importMapOnOrigin', () => {
	it('prefixes root-relative values and scope keys with the origin as written', () => {
		const origin = 'http://[fd6f:72e:8d34::2]:5173';
		const map = {
			imports: { '@nativescript/core': '/node_modules/@nativescript/core/index.js?v=1', lodash: '/node_modules/.vite/deps/lodash.js?v=2' },
			scopes: { '/node_modules/pkg/': { dep: '/node_modules/dep/index.js' } },
		};
		expect(importMapOnOrigin(map, origin)).toEqual({
			imports: {
				'@nativescript/core': `${origin}/node_modules/@nativescript/core/index.js?v=1`,
				lodash: `${origin}/node_modules/.vite/deps/lodash.js?v=2`,
			},
			scopes: { [`${origin}/node_modules/pkg/`]: { dep: `${origin}/node_modules/dep/index.js` } },
		});
	});

	it('leaves URLs that are not root-relative as they are', () => {
		const map = { imports: { a: 'http://other:1/a.js', b: 'ns-host://runtime', c: '//cdn/c.js', d: './d.js' } };
		expect(importMapOnOrigin(map, 'http://127.0.0.1:5173')).toEqual(map);
	});

	it('adds no scopes when the map has none', () => {
		expect(importMapOnOrigin({ imports: {} }, 'http://127.0.0.1:5173')).toEqual({ imports: {} });
	});
});

describe('devServerWsUrl', () => {
	it('is the ws(s) URL of the path on the origin, with the token', () => {
		expect(devServerWsUrl('http://127.0.0.1:5173', { wsPath: '/vite-hmr' }, 'a+b/c=')).toBe('ws://127.0.0.1:5173/vite-hmr?token=a%2Bb%2Fc%3D');
		expect(devServerWsUrl('https://dev.example.com:8443', { wsPath: '/app/vite-hmr' }, 't')).toBe('wss://dev.example.com:8443/app/vite-hmr?token=t');
		expect(devServerWsUrl('http://[fd6f:72e:8d34::2]:5173', { wsPath: '/vite-hmr' }, 't')).toBe('ws://[fd6f:72e:8d34::2]:5173/vite-hmr?token=t');
	});

	it('replaces the port when the WebSocket listens on its own', () => {
		expect(devServerWsUrl('http://192.168.1.5:5173', { wsPath: '/vite-hmr', wsPort: 24678 }, 't')).toBe('ws://192.168.1.5:24678/vite-hmr?token=t');
		expect(devServerWsUrl('http://[fd00::2]:5173', { wsPath: '/vite-hmr', wsPort: 24678 }, 't')).toBe('ws://[fd00::2]:24678/vite-hmr?token=t');
		expect(devServerWsUrl('http://devbox', { wsPath: '/vite-hmr', wsPort: 24678 }, 't')).toBe('ws://devbox:24678/vite-hmr?token=t');
	});

	it('omits an empty token', () => {
		expect(devServerWsUrl('http://127.0.0.1:5173', { wsPath: '/vite-hmr' }, '')).toBe('ws://127.0.0.1:5173/vite-hmr');
	});
});

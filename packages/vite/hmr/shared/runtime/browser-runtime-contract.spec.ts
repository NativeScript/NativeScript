import { describe, expect, it } from 'vitest';

import { assertNsDevSessionDescriptor, isNsDevPlatform } from './browser-runtime-contract.js';

const DESCRIPTOR = {
	entryPath: '/src/main.ts',
	clientPath: '/@id/__x00__virtual:ns-dev-client',
	wsPath: '/vite-hmr',
	wsProtocol: 'vite-hmr',
	platform: 'ios',
};

describe('browser runtime contract', () => {
	it('accepts a valid dev session descriptor', () => {
		expect(() => assertNsDevSessionDescriptor(DESCRIPTOR)).not.toThrow();
		expect(() => assertNsDevSessionDescriptor({ ...DESCRIPTOR, wsPort: 24678 })).not.toThrow();
	});

	it('accepts every NativeScript platform and rejects others', () => {
		for (const platform of ['ios', 'android', 'visionos', 'tvos']) expect(() => assertNsDevSessionDescriptor({ ...DESCRIPTOR, platform })).not.toThrow();
		expect(() => assertNsDevSessionDescriptor({ ...DESCRIPTOR, platform: 'web' })).toThrow();
	});

	it('rejects a descriptor without a WebSocket path or with an invalid port', () => {
		expect(() => assertNsDevSessionDescriptor({ ...DESCRIPTOR, wsPath: '' })).toThrow('Missing dev session field: wsPath');
		expect(() => assertNsDevSessionDescriptor({ ...DESCRIPTOR, wsPort: '24678' })).toThrow('Invalid dev session wsPort');
	});

	it('accepts every NativeScript dev platform, including windows, linux, harmonyos and tizen', () => {
		for (const platform of ['ios', 'android', 'visionos', 'windows', 'linux', 'harmonyos', 'tizen']) {
			expect(isNsDevPlatform(platform)).toBe(true);
		}
		expect(isNsDevPlatform('web')).toBe(false);
		expect(() => assertNsDevSessionDescriptor({ ...DESCRIPTOR, platform: 'windows' })).not.toThrow();
	});
});

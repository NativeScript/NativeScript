import { describe, expect, it } from 'vitest';

import { NS_DEFAULT_DEV_FEATURE_FLAGS, NS_DEFAULT_HOST_MODULES, assertNsDevSessionDescriptor } from './browser-runtime-contract.js';

const DESCRIPTOR = {
	sessionId: 'session-1',
	entryPath: '/src/main.ts',
	clientPath: '/@id/__x00__virtual:ns-dev-client',
	wsPath: '/vite-hmr',
	wsProtocol: 'vite-hmr',
	platform: 'ios',
	runtimeConfigPath: '/__ns_dev__/import-map.mjs',
	hostModules: [...NS_DEFAULT_HOST_MODULES],
	features: { ...NS_DEFAULT_DEV_FEATURE_FLAGS },
};

describe('browser runtime contract', () => {
	it('accepts a valid dev session descriptor', () => {
		expect(() => assertNsDevSessionDescriptor(DESCRIPTOR)).not.toThrow();
		expect(() => assertNsDevSessionDescriptor({ ...DESCRIPTOR, wsPort: 24678 })).not.toThrow();
	});

	it('rejects a descriptor with an invalid host module id', () => {
		expect(() => assertNsDevSessionDescriptor({ ...DESCRIPTOR, hostModules: ['vendor://runtime'] })).toThrow('Invalid dev session hostModules');
	});

	it('rejects a descriptor without a WebSocket path or with an invalid port', () => {
		expect(() => assertNsDevSessionDescriptor({ ...DESCRIPTOR, wsPath: '' })).toThrow('Missing dev session field: wsPath');
		expect(() => assertNsDevSessionDescriptor({ ...DESCRIPTOR, wsPort: '24678' })).toThrow('Invalid dev session wsPort');
	});
});

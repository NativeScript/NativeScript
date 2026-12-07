import nsModule from 'ns:module';
import type { NsRuntimeDevHostApi } from './browser-runtime-contract.js';

/** The runtime's dev surface: the `ns:module` builtin. */
export function nsRuntimeDevHostApi(): NsRuntimeDevHostApi {
	return nsModule;
}

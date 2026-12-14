import type { Plugin } from 'vite';
import { BUNDLER_CONTEXT_VIRTUAL_ID } from './bundler-context.js';
import { getCliFlags } from './cli-flags.js';

/**
 * Virtual module that imports the style system and the bundler context. The
 * HMR boot bundle leaves the bundler context to the served app entry, which
 * imports it there.
 *
 * The entry (`virtual:entry-with-polyfills`, see main-entry.ts) imports this
 * module immediately after `bundle-entry-points`, so its body evaluates after
 * core's entry points but before the user's main module.
 */
export const UI_REGISTRATION_VIRTUAL_ID = 'virtual:ns-ui-registration';
const RESOLVED_ID = '\0' + UI_REGISTRATION_VIRTUAL_ID;

const REGISTRATION_CODE = `import '@nativescript/core/ui/styling/style';
import '@nativescript/core/ui/styling/style-properties';
import 'virtual:ns-bundler-context';
`;

const BUNDLER_CONTEXT_IMPORT = `import '${BUNDLER_CONTEXT_VIRTUAL_ID}';\n`;

/** The module's code; `hmrActive` drops the bundler context import. */
export function createUiRegistrationCode(opts: { hmrActive?: boolean } = {}): string {
	return opts.hmrActive ? REGISTRATION_CODE.replace(BUNDLER_CONTEXT_IMPORT, '') : REGISTRATION_CODE;
}

export function createUiRegistrationPlugin(flavor: 'typescript' | 'javascript'): Plugin {
	let hmrActive = false;
	return {
		name: `ns-ui-registration-${flavor === 'typescript' ? 'ts' : 'js'}`,
		enforce: 'pre',
		configResolved(config) {
			// Same condition as `baseConfig`'s `hmrActive`, which wires this plugin.
			hmrActive = config.mode === 'development' && !!getCliFlags().hmr;
		},
		resolveId(id) {
			if (id === UI_REGISTRATION_VIRTUAL_ID) return RESOLVED_ID;
			return null;
		},
		load(id) {
			if (id !== RESOLVED_ID) return null;
			return { code: createUiRegistrationCode({ hmrActive }), map: null } as any;
		},
	};
}

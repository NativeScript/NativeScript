import type { Plugin } from 'vite';
import { BUNDLER_CONTEXT_VIRTUAL_ID } from './bundler-context.js';
import { getCliFlags } from './cli-flags.js';

/**
 * Virtual module that imports the style system and the bundler context, and
 * applies View prototype guards. The HMR boot bundle leaves the bundler context
 * to the served app entry, which imports it there.
 *
 * The entry (`virtual:entry-with-polyfills`, see main-entry.ts) imports this
 * module immediately after `bundle-entry-points`, so its body evaluates after
 * core's entry points but before the user's main module.
 */
export const UI_REGISTRATION_VIRTUAL_ID = 'virtual:ns-ui-registration';
const RESOLVED_ID = '\0' + UI_REGISTRATION_VIRTUAL_ID;

// TypeScript flavor: statically import the core UI barrel (the ns-core-external
// plugin rewrites it to the canonical core URL under HMR); guard flex/layout
// View accessors against early writes.
const TS_REGISTRATION_CODE = `import '@nativescript/core/ui/styling/style';
import '@nativescript/core/ui/styling/style-properties';
import * as __nsCoreUi from '@nativescript/core/ui';
import 'virtual:ns-bundler-context';
(function(){
  try {
    const __ui = __nsCoreUi;
    if (__ui && __ui.View) {
      const View = __ui.View;
      const props = ['order','flexGrow','flexShrink','flexWrapBefore','alignSelf'];
      for (const p of props) {
        const d = Object.getOwnPropertyDescriptor(View.prototype, p);
        if (d && typeof d.set === 'function') {
          const origSet = d.set;
          Object.defineProperty(View.prototype, p, {
            configurable: true,
            enumerable: d.enumerable,
            get: d.get,
            set(value){
              if (value === undefined || value === null) return;
              if (!this || !this._style) {
                try { if (this && !this._style) this._style = this.style; } catch(_) {}
                if (!this || !this._style) return;
              }
              return origSet.call(this, value);
            }
          });
        }
      }
      // Force layout invalidation for alignment/visibility/size property changes
      const forceProps = ['horizontalAlignment','verticalAlignment','visibility','height','width'];
      for (const p of forceProps) {
        const d = Object.getOwnPropertyDescriptor(View.prototype, p);
        if (d && typeof d.set === 'function') {
          const orig = d.set;
          Object.defineProperty(View.prototype, p, {
            configurable: true,
            enumerable: d.enumerable,
            get: d.get,
            set(value){
              const prev = this[p];
              try { orig.call(this, value); } finally {
                if (prev !== value) { try { this && this.requestLayout && this.requestLayout(); } catch(_) {} }
              }
            }
          });
        }
      }
    }
  } catch(_) {}
})();
`;

// JavaScript flavor: resolve the UI barrel via the runtime module registry
// (global.loadModule) instead of a static namespace import; flex guard only.
const JS_REGISTRATION_CODE = `// Ensure style system is initialized before any UI component modules register CSS properties
import '@nativescript/core/ui/styling/style';
import '@nativescript/core/ui/styling/style-properties';
import 'virtual:ns-bundler-context';
// Patch CSS accessors to be resilient to early default initializations before style exists
(function(){
  try {
    const __ui = global.loadModule ? global.loadModule('@nativescript/core/ui') : null;
    if (__ui && __ui.View) {
      const View = __ui.View;
      const props = ['order','flexGrow','flexShrink','flexWrapBefore','alignSelf'];
      for (const p of props) {
        const d = Object.getOwnPropertyDescriptor(View.prototype, p);
        if (d && typeof d.set === 'function') {
          const origSet = d.set;
          Object.defineProperty(View.prototype, p, {
            configurable: true,
            enumerable: d.enumerable,
            get: d.get,
            set(value){
              if (value === undefined || value === null) return;
              if (!this || !this._style) {
                try { if (this && !this._style) this._style = this.style; } catch(_) {}
                if (!this || !this._style) return;
              }
              return origSet.call(this, value);
            }
          });
        }
      }
    }
  } catch(_) {}
})();
`;

const BUNDLER_CONTEXT_IMPORT = `import '${BUNDLER_CONTEXT_VIRTUAL_ID}';\n`;

/** The module's code; `hmrActive` drops the bundler context import. */
export function createUiRegistrationCode(flavor: 'typescript' | 'javascript', opts: { hmrActive?: boolean } = {}): string {
	const code = flavor === 'typescript' ? TS_REGISTRATION_CODE : JS_REGISTRATION_CODE;
	return opts.hmrActive ? code.replace(BUNDLER_CONTEXT_IMPORT, '') : code;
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
			return { code: createUiRegistrationCode(flavor, { hmrActive }), map: null } as any;
		},
	};
}

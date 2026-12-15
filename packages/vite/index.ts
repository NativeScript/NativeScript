export * from './configuration/base.js';
export * from './configuration/javascript.js';
export * from './configuration/typescript.js';

// App components plugin for custom Android Activity/Application classes
export { appComponentsPlugin, type AppComponentsOptions } from './helpers/app-components.js';
export type { DependencyConfigContext, DependencyConfigsOptions, DependencyConfigsSetting, DependencyViteConfig } from './helpers/external-configs.js';

// Helper for parsing `--env.foo=bar` style flags forwarded by the NativeScript
// CLI (and any other `vite … -- --env.X=Y` invocation). Exposed so apps with a
// custom `vite.config.ts` can read the same flag set the base config sees
// without having to re-implement the parser.
export { getCliFlags } from './helpers/cli-flags.js';

// Keep `ns:` / `node:` builtin modules for the NativeScript runtime.
export { nativescriptBuiltinModules, type NativeScriptBuiltinModulesOptions } from './helpers/builtin-modules.js';

// Compile ns:interop / ns:native for runtimes without those builtin modules.
export { nativescriptLegacyInterop, nativescriptNativeNamespaceImports, type NativeScriptLegacyInteropOptions } from './helpers/native-interop-plugin.js';

// HMR dev server settings, such as what the app boots when the dev server is unreachable.
export { nativescriptDevServer, type NativeScriptDevServerOptions, type OfflineFallback } from './helpers/dev-server-options.js';

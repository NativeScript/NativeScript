/**
 * `@nativescript/vite/framework` — the surface a framework package uses to
 * register its own NativeScript flavor (dev-server side, Node). HMR for the
 * flavor comes from the framework's own Vite plugin; the flavor only supplies
 * device loader configuration.
 */
export { registerFrameworkFlavor, getFrameworkFlavor, isBuiltInFlavor } from './hmr/framework-flavors.js';
export type { FrameworkFlavorDefinition, FrameworkBootContext } from './hmr/framework-flavors.js';
export type { FrameworkServerStrategy, FrameworkEntryBoundary } from './hmr/server/framework-strategy.js';

export { baseConfig, type NativeScriptBaseOptions } from './configuration/base.js';
// A flavor returns its config through this, last.
export { applyDependencyConfigs } from './helpers/external-configs.js';
export type { DependencyConfigContext, DependencyConfigsOptions, DependencyConfigsSetting, DependencyViteConfig } from './helpers/external-configs.js';
export { getTypeCheckPlugins, resolveTypeCheckMode } from './helpers/typescript-check.js';
export type { TypeCheckControlOptions, TypeCheckSetting, TypeCheckFlavor, TypeCheckMode } from './helpers/typescript-check.js';

// Project layout as the NativeScript build sees it, so a flavor's plugins agree with it.
export { getCliFlags } from './helpers/cli-flags.js';
export { resolveVerboseFlag } from './helpers/logging.js';
export { getMonorepoWorkspaceRoot, getPackageJson, getProjectTSConfigPath } from './helpers/project.js';
export { getProjectAppPath, getProjectAppRelativePath } from './helpers/utils.js';
export { resolveProjectMainEntryPath } from './hmr/server/vite-plugin.js';
export { viteUrlForFile } from './hmr/server/vite-url.js';

// HMR dev server settings, such as what the app boots when the dev server is unreachable.
export { nativescriptDevServer, type NativeScriptDevServerOptions, type OfflineFallback } from './helpers/dev-server-options.js';

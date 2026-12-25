/**
 * `@nativescript/vite/extension`: the surface a separately installed dev tool
 * uses to observe and extend the HMR dev server (`docs/extensions.md`).
 * Versioned by {@link NS_VITE_EXTENSION_API_VERSION}.
 *
 * Device traffic an extension sends goes to each socket with
 * `client.send`, never through `server.ws.send`: the update gate holds and
 * releases what goes through the latter.
 */
export { NS_VITE_EXTENSION_API_VERSION, registerDevClientModule, registerDevServerUpdateObserver } from './hmr/server/extension.js';
export type { DevClientModule, DevServerUpdateObserver } from './hmr/server/extension.js';
export { isDevToken } from './hmr/server/dev-boot-routes.js';
export { relaunchApp } from './hmr/server/app-restart.js';
export type { DevTokenConfig } from './hmr/server/dev-boot-routes.js';
export type { UpdateRerunEventData } from './hmr/shared/protocol.js';

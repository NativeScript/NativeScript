---
title: Dev server extensions
description: How a separately installed dev tool observes what the HMR dev server does with each save and runs code in the device's HMR runtime, through @nativescript/vite/extension.
---

# Dev server extensions

A dev tool installed alongside the app, such as an inspector or an editor integration, can extend the HMR dev server without the app changing its Vite config. It can:

- observe what the dev server does with each save: the update it announced, the update it rejected, the app restart it asked for;
- have the device's dev client load one of its modules before the HMR runtime starts;
- from that module, observe the device HMR runtime as it applies each update, and exchange custom events with the dev server over the HMR socket.

The surface is `@nativescript/vite/extension` on the dev server and `@nativescript/vite/hmr/client/extension.js` on the device, versioned together by `NS_VITE_EXTENSION_API_VERSION` (currently `1`). It is bumped on any change an extension built against the previous version would break on, so an extension should check it and stay inactive on a version it doesn't know.

Nothing here runs unless an extension registers. An app with no extension installed gets exactly the same dev server and device runtime.

[[toc]]

## Loading an extension

`@nativescript/vite` applies the `nativescript.vite.mjs` of every package the app's package.json lists (the `dependencyConfigs` option of `baseConfig` selects which). An extension ships one whose config adds a Vite plugin, and registers from that plugin's `configureServer`:

```js
// my-dev-tool/nativescript.vite.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NS_VITE_EXTENSION_API_VERSION, registerDevClientModule, registerDevServerUpdateObserver } from '@nativescript/vite/extension';

const packageDir = path.dirname(fileURLToPath(import.meta.url));

export default (config, { hmr }) => {
	if (!hmr || NS_VITE_EXTENSION_API_VERSION !== 1) return;
	return {
		plugins: [
			{
				name: 'my-dev-tool',
				apply: 'serve',
				configureServer(server) {
					registerDevClientModule(server, { specifier: 'my-dev-tool/device', packageDir });
					registerDevServerUpdateObserver(server, {
						updateAnnounced: (data) => server.config.logger.info(`updated ${data.changed.join(', ')}`),
						updateRejected: (error, files) => server.config.logger.info(`rejected ${files.join(', ')}: ${error.message}`),
						restartRequested: (reason) => server.config.logger.info(`restart: ${reason}`),
					});
				},
			},
		],
	};
};
```

```js
// my-dev-tool/device.js, exported as `my-dev-tool/device`
import { registerHmrRuntimeExtension } from '@nativescript/vite/hmr/client/extension.js';

registerHmrRuntimeExtension((host) => {
	host.setObserver({
		received: (update) => host.send('my-dev-tool:update', { timestamp: update.timestamp, paths: update.paths }),
		importFailed() {},
		reimported() {},
		settled: () => host.send('my-dev-tool:settled', {}),
		failed() {},
		restarting() {},
		finished() {},
	});
	return { handle(event, data) {} };
});
```

The config function is called while the app's Vite config is built, for release builds too, so it returns nothing unless `hmr` is set. The file is loaded with `require()`, so it can't use a top-level await.

## Dev server

`registerDevServerUpdateObserver(server, observer)` adds an observer of that dev server and returns the function that removes it. Observers are called in registration order; registering one again changes nothing.

| Method | Called |
| --- | --- |
| `updateAnnounced(data)` | Right after the `ns:rerun` announcement went out, before its `update`. `data` is the announcement: the update's `timestamp`, and the device URLs it `changed` and will `rerun`. |
| `updateRejected(error, files)` | After the `error` payload went out for an update that failed its check, or for a save whose hot-update hook threw (an SFC that no longer parses). No device applied it. `files` are device URLs. |
| `restartRequested(reason)` | Once per app restart the dev server asks for. |

`registerDevClientModule(server, { specifier, packageDir })` has the dev client import `specifier`, a bare specifier resolved from the app root, before it starts the device HMR client. Call it from `configureServer`. The dev server serves `packageDir`, and since a dev client module evaluates once per app process, an edit under `packageDir` restarts the app instead of hot-updating it.

Also exported:

- `isDevToken(token, server.config)`: timing-safe check of a token against the dev server's WebSocket token, for HTTP routes the extension adds.
- `relaunchApp(reason)`: asks the NativeScript CLI to relaunch the app; returns false, doing nothing, when no CLI is attached.

An extension sends to devices through each socket's `client.send`, never through `server.ws.send`: the update gate holds and releases what goes through the latter. It receives custom events from devices with Vite's `server.ws.on(event, (data, client) => …)`.

## Device

`registerHmrRuntimeExtension(factory)` adds an extension every HMR runtime created afterwards gets, and returns the function that removes it. A dev client module registers it when it loads, which is before the runtime starts. The factory gets a host of its own:

| Host member | |
| --- | --- |
| `send(event, data)` | Sends a custom event on the HMR socket. |
| `origin` | The dev server origin, without a trailing slash. |
| `wsUrl` | Vite's HMR WebSocket URL, token included. |
| `setObserver(observer)` | Installs this extension's update observer, or removes it with `undefined`. |

The factory returns `{ handle(event, data) }`, called with every custom event the device receives (`vite:ws:disconnect` included), after Vite's listeners ran and before the runtime handles it. An extension can't keep an event from the runtime.

An update observer is called, for each `update` payload the runtime applies, with `received(update)`, any of `importFailed(error)`, `reimported()`, `settled()`, `failed(error)` and `restarting(reason)`, then `finished()`. `update` (`HmrUpdateInfo`) carries the `timestamp` its `ns:rerun` announcement had, whether it is a `hot` update or an entry `reboot`, the updated `paths`, every module it re-evaluates (`rerun`) and, when the runtime can list its modules, the loaded instances it `replaced` and `retained`. The optional `inPlace(work)` reports the modules a custom event's listeners started loading, such as a framework's in-place component update outside Vite's `update` payloads.

`@nativescript/vite/hmr/client/extension-support.js` exports helpers for device code (`deviceModuleUrlsInStack`, `viteUrlCandidates`); `@nativescript/vite/hmr/client/extension-overlay.js` exports the dev overlay's state (`getRuntimeState`), and imports `@nativescript/core`.

## Isolation

An extension can't break HMR. Every observer method, factory and `handle` call is wrapped: a throw is logged and changes nothing the dev server sends or the runtime does, and other extensions are still called. A dev client module that fails to load is logged and skipped, and the HMR client starts without it.

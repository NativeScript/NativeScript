---
title: Dev server extensions
description: How a separately installed dev tool observes what the HMR dev server does with each save and runs code in the device's HMR runtime, through @nativescript/vite/extension.
---

# Dev server extensions

A dev tool installed alongside the app, such as an inspector or an editor integration, can extend the HMR dev server without the app changing its Vite config. It can:

- observe what the dev server does with each save: the update it announced, the update it rejected, the app restart it asked for;
- have the device's dev client load one of its modules before the HMR runtime starts;
- from that module, observe the device HMR runtime as it applies each update, and exchange custom events with the dev server over the HMR socket.

The surface is `@nativescript/vite/extension` on the dev server and `@nativescript/vite/hmr/client/extension.js` on the device. Both export `NS_VITE_EXTENSION_API_VERSION` (currently `1`), which versions them together. It changes only for a change an extension built against the previous version could break on; an addition, such as a new export or a new optional observer method, leaves it unchanged. So an extension lists the versions it supports and stays inactive on any other, and detects an addition by checking that it exists.

Nothing here runs unless an extension registers. An app with no extension installed gets the same dev server and device runtime; the only difference is that the device loads one more module, `hmr/client/extension.js`, which has no side effects.

[[toc]]

## Loading an extension

`@nativescript/vite` applies the `nativescript.vite.mjs` of every package the app's package.json lists (the `dependencyConfigs` option of `baseConfig` selects which). An extension ships one whose config adds a Vite plugin, and registers from that plugin's `configureServer`:

```js
// my-dev-tool/nativescript.vite.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NS_VITE_EXTENSION_API_VERSION, registerDevClientModule, registerDevServerUpdateObserver } from '@nativescript/vite/extension';

const packageDir = path.dirname(fileURLToPath(import.meta.url));
const SUPPORTED_API_VERSIONS = [1];

export default (config, { hmr }) => {
	if (!hmr || !SUPPORTED_API_VERSIONS.includes(NS_VITE_EXTENSION_API_VERSION)) return;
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
		settled: () => host.send('my-dev-tool:settled', {}),
	});
	return { handle(event, data) {} };
});
```

The config function is called while the app's Vite config is built, for release builds too, so it returns nothing unless `hmr` is set. The file is loaded with `require()`, so it can't use a top-level await.

## Module URLs

Two forms of module URL appear below:

- a **Vite URL** is a root-relative path as the dev server serves the module: `/src/app.ts`, `/node_modules/…`, `/@fs/…` or `/@id/…`, with no origin and no `?t=` stamp;
- a **device URL** is the absolute URL the device loaded a module instance from: the dev server origin, the Vite URL and its query, such as `http://192.168.1.5:5173/src/app.ts?t=1718000000000`.

## Dev server

`registerDevServerUpdateObserver(server, observer)` adds an observer of that dev server and returns the function that removes it. Observers are called in registration order; registering one again changes nothing. Every method is optional.

| Method | Called |
| --- | --- |
| `updateAnnounced(data)` | Right after the `ns:rerun` announcement went out, before its `update`. `data` is the announcement: the update's `timestamp`, and the Vite URLs it `changed` and will `rerun`. |
| `updateRejected(error, files)` | For an update that failed its check, or for a save whose hot-update hook threw (an SFC that no longer parses), after the `error` payload went out to the connected devices. It is called even when no device is connected to get that payload. No device applied the update. `files` are Vite URLs. |
| `restartRequested(reason)` | Once per app restart the dev server asks for. |

What an observer is not told:

- A device that connects after missing updates is sent a catch-up reboot of the app entry, or the error payload if that reboot fails its check. Neither is announced to the observer. A catch-up that needs an app restart is, through `restartRequested`.
- A hot-update hook that threw is told apart from one still running by when the save's other environments' hooks run, so its `updateRejected` is inferred: it is matched to a save made within a time window (10 seconds). A dev server with no environment besides `client` can't detect it, and calls no `updateRejected` for it.

`registerDevClientModule(server, { specifier, packageDir })` has the dev client import `specifier`, a bare specifier resolved from the app root, before it starts the device HMR client. Call it from `configureServer`. It adds `packageDir` to Vite's `server.fs.allow`, so the dev server serves it, and since a dev client module evaluates once per app process, an edit under `packageDir` restarts the app instead of hot-updating it. A specifier that doesn't resolve is left out of the dev client with a warning in the dev server log, and the app boots without it.

Also exported:

- `isDevToken(token, server.config)`: timing-safe check of a token against the dev server's WebSocket token, for HTTP routes the extension adds.
- `relaunchApp(reason)`: asks the NativeScript CLI to relaunch the app; returns false, doing nothing, when no CLI is attached.

An extension imports `@nativescript/vite` as a peer dependency, so it loads the app's copy. Registrations are shared between copies of the package, but `relaunchApp` called from a second copy reaches only the CLI: the serving copy doesn't notify its devices or observers, and doesn't clear its pending restart on connect, so a device's first connection after a dev server restart may request a second app restart.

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

An update observer, whose methods are all optional, is called, for each `update` payload the runtime applies, with `received(update)`, any of `importFailed(error)`, `reimported()`, `settled()`, `failed(error)` and `restarting(reason)`, then `finished()`. `update` (`HmrUpdateInfo`) carries the `timestamp` its `ns:rerun` announcement had, whether it is a `hot` update or an entry `reboot`, the Vite URLs of the updated `paths` and of every module it re-evaluates (`rerun`) and, when the runtime can list its modules, the device URLs of the loaded instances it `replaced` and `retained`. The optional `inPlace(work)` reports the device URLs of the modules a custom event's listeners started loading, such as a framework's in-place component update outside Vite's `update` payloads.

- An update that arrives while an app restart is pending is dropped: the server observer may have been told of it with `updateAnnounced`, but the device observer gets no call at all.
- `restarting(reason)` is called only for a restart the device itself asks for (such as for a declined module, a Vite full reload or the overlay's restart action). A restart the dev server requires reaches the device as the `ns:restart-required` custom event, which an extension sees in `handle`.

`@nativescript/vite/hmr/client/extension-support.js` exports helpers for device code (`deviceModuleUrlsInStack`, `viteUrlCandidates`); `@nativescript/vite/hmr/client/extension-overlay.js` exports the dev overlay's state (`getRuntimeState`), and imports `@nativescript/core`.

## Isolation

An extension can't break HMR. Every observer method, factory and `handle` call is wrapped: a throw is logged and changes nothing the dev server sends or the runtime does, and other extensions are still called. A dev client module that doesn't resolve on the dev server, or fails to load on the device, is logged and skipped, and the HMR client starts without it.

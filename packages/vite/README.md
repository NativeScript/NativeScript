<p align="center">
  <a href="https://nativescript.org">
    <img alt="NativeScript" src="https://raw.githubusercontent.com/NativeScript/artwork/main/logo/export/NativeScript_Logo_Dark_Transparent.png" width="100"/>
  </a>
</p>

<h1 align="center">@nativescript/vite</h1>

<p align="center">
  <b>Vite integration for NativeScript apps.</b>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@nativescript/vite"><img src="https://img.shields.io/npm/v/@nativescript/vite.svg" alt="npm version"></a>
  <a href="https://github.com/NativeScript/NativeScript/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="license"></a>
</p>

<p align="center">
  <a href="https://docs.nativescript.org/configuration/vite">Documentation</a> · 
  <a href="https://docs.nativescript.org/setup/">Environment Setup</a> · 
  <a href="https://github.com/NativeScript/NativeScript/blob/main/tools/notes/CONTRIBUTING.md">Contribute</a> · 
  <a href="https://nativescript.org/discord">Community</a>
</p>

---

## Prerequisites

- NativeScript 9 or higher

## Install

```sh
npm i @nativescript/vite -D
```

## Quick start (`init`)

To bootstrap an existing NativeScript app for Vite, run from your app root:

```bash
npx nativescript-vite init
```

This will:

- Generate a `vite.config.mts` using the detected project flavor (Angular, Vue, React, Solid, TypeScript, or JavaScript — or a flavor a dependency declares, see below) and the corresponding helper subpath from `@nativescript/vite`.
- Add the dependency `@valor/nativescript-websockets`.
- Append `.ns-vite-build` to `.gitignore` if it is not already present.

After running `init`, you have two ways to work with Vite:

1. HMR workflow (default — the CLI starts the dev server for you)

```bash
ns debug ios
ns debug android
```

2. Standard dev workflow (non-HMR)

```bash
ns debug ios --no-hmr
ns debug android --no-hmr
```

### How a device reaches the dev server

The NativeScript CLI picks the dev server address for each device (loopback
for a simulator or an `adb reverse` tunnel, the USB tunnel of a physical
iPhone, the Mac's LAN address otherwise) and writes it, with the dev server's
token, into a `dev-server.json` next to `bundle.mjs` on that device. The dev
server itself knows no device address. Relevant settings:

- `NS_HMR_HOST=<host[:port]>` — point every device at an explicit host (CI / tunnels).
- `NS_HMR_NO_ADB_REVERSE=1` — don't tunnel Android devices with `adb reverse`.

## Custom HMR sessions

The CLI picks the dev-server settings for each session on its own:

- **Port** — the first free port at or above `NS_HMR_PORT` (default `5173`),
  the same way `vite` moves off a busy port. Whatever it picks is in every
  device's `dev-server.json`, bound by the dev server and (on Android)
  tunnelled with `adb reverse`, so all three always agree.
- **Staging directory** — `.ns-vite-build/<platform>`, so iOS and Android
  builds never overwrite each other's output.

Both can still be pinned explicitly:

| Environment variable | Purpose | Default |
| --- | --- | --- |
| `NS_HMR_PORT` | Preferred Vite dev-server port; the CLI moves to the next free port when it is taken | `5173` |
| `NS_HMR_STRICT_PORT` | Fail instead of moving when `NS_HMR_PORT` is taken (Vite's `strictPort`) — for tunnels / CI that forward a fixed port | unset |
| `NS_VITE_DIST_DIR` | Project-relative staging directory used for Vite output before the NativeScript CLI copies it into the platform app | `.ns-vite-build/<platform>` |

The environment settings only need to be visible to the `ns` process — the CLI
propagates them (and the values it picks) to the dev server it spawns.

### Running two platforms at once

Start both; nothing to configure:

```bash
# Terminal 1
ns debug ios       # dev server on 5173

# Terminal 2
ns debug android   # 5173 is busy → dev server on 5174
```

Each session gets its own port and staging directory. Older CLIs that don't
pick ports need them set by hand per terminal:

```bash
# Terminal 1: iOS
NS_HMR_PORT=5173 NS_VITE_DIST_DIR=.ns-vite-build/ios ns debug ios

# Terminal 2: Android
NS_HMR_PORT=5174 NS_VITE_DIST_DIR=.ns-vite-build/android ns debug android
```

The inline environment syntax above is for POSIX shells; use the equivalent
assignment on Windows.

### Advanced: running `vite serve` yourself

The dev server is just `vite serve -- --env.<platform> --env.hmr`. You can run
it standalone for diagnostics, but do **not** run it alongside `ns run`/`ns debug`
for the same platform — both would try to bind the same port. CLI-managed is the
supported default.

## Usage

1) Create `vite.config.mts` (the `.mts` extension keeps the config ESM without setting `"type": "module"` in the app's package.json, avoiding Vite's `configLoader: 'native'` warning):

```ts
import { defineConfig, mergeConfig, UserConfig } from 'vite';
import { typescriptConfig } from '@nativescript/vite/typescript';

export default defineConfig(({ mode }): UserConfig => {
	return mergeConfig(typescriptConfig({ mode }), {});
});
```

Framework-specific configs should be imported from their matching subpaths to avoid loading unrelated framework tooling:

```ts
import { angularConfig } from '@nativescript/vite/angular';
import { reactConfig } from '@nativescript/vite/react';
import { solidConfig } from '@nativescript/vite/solid';
import { vueConfig } from '@nativescript/vite/vue';
```

Plain JavaScript apps use the JavaScript helper and do not need `typescript` installed:

```ts
import { javascriptConfig } from '@nativescript/vite/javascript';
```

The TypeScript compiler is loaded only when a source needs the `@NativeClass` ES5 downlevel or when build-time type checking runs. If a plugin ships `@NativeClass`-decorated code and `typescript` is missing, the build logs a warning asking you to add `typescript` as a devDependency. Path aliases for JavaScript apps are read from `jsconfig.json` when there is no `tsconfig.json`.

### Flavors from other packages

A framework can ship its own flavor as a package: a config helper that calls
`registerFrameworkFlavor` and `baseConfig` from `@nativescript/vite/framework` and adds the
framework's own Vite plugin, which provides HMR through Vite's standard protocol and
`import.meta.hot`. `init` and flavor detection pick it up from a `nativescript.vite`
declaration in that package's `package.json`. The Octane flavor,
[`@nativescript-community/vite-octane`](https://github.com/nativescript-community/octane), is built this way:

```ts
import { octaneConfig } from '@nativescript-community/vite-octane';

export default defineConfig(({ mode }) => octaneConfig({ mode }));
```

See [docs/framework-flavors.md](./docs/framework-flavors.md) for the full walkthrough.

2) Update `nativescript.config.ts`:

```ts
import { NativeScriptConfig } from '@nativescript/core';

export default {
	// add these:
	bundler: 'vite',
	bundlerConfigPath: 'vite.config.mts',
} as NativeScriptConfig;
```

3) Enjoy Vite.

### Runtime builtin modules (`ns:` / `node:`)

The NativeScript runtimes provide builtin modules under the `ns:` scheme (`ns:util`, `ns:module`, `ns:worker_threads`, …) and resolve them themselves. Every `ns:` import is left as-is in the output, including modules added in future runtime versions, and so is `node:module`. This covers `vite build`, workers and HMR dev sessions.

To also use the runtime's other `node:` shims, add another `nativescriptBuiltinModules` instance (only list the ones your runtime version ships; other `node:` imports become an empty stub). Use `resolve.alias` to forward bare names, which libraries often import, or to polyfill a builtin the runtime doesn't ship:

```ts
import { defineConfig, mergeConfig, UserConfig } from 'vite';
import { nativescriptBuiltinModules } from '@nativescript/vite';
import { typescriptConfig } from '@nativescript/vite/typescript';

export default defineConfig(({ mode }): UserConfig => {
	return mergeConfig(typescriptConfig({ mode }), {
		plugins: [nativescriptBuiltinModules({ include: ['node:worker_threads'] })],
		resolve: {
			alias: {
				worker_threads: 'node:worker_threads',
				'ns:url': '/abs/path/to/polyfills/ns-url.js',
			},
		},
	});
});
```

## Explore More

Check out the [NativeScript Vite documentation](https://docs.nativescript.org/configuration/vite) for more configuration options and features.

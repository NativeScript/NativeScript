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

## Requirements

- NativeScript CLI 9.2 or newer.
- The 9.2 runtimes: `@nativescript/ios` 9.2 and `@nativescript/android` 9.2.

Older CLIs and runtimes are not supported.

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

- Generate a `vite.config.mts` using the detected project flavor (Vue, React, Solid, Svelte, TypeScript, or JavaScript — or a flavor a dependency declares, see below) and the corresponding helper subpath from `@nativescript/vite`. Angular apps install `@nativescript/vite-angular` first; `init` asks for it when it is missing.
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

### When the dev server is unreachable

An HMR app launched while its dev server is down, or out of the device's reach,
boots an offline copy of the app instead, says so in a dismissable notice, and
restarts into a live session once the server answers. The dev server keeps that
copy on the device (in `ns-vite-dev-snapshot/`) as you work, without restarting
the app. What the copy holds is the `offlineFallback` setting:

| Value | Offline, the app runs |
| --- | --- |
| `'snapshot'` (default) | The modules the device last loaded from the dev server. Code it never loaded, such as a lazy route never opened, is missing. |
| `'build'` | A full development build, the one `--no-hmr` builds, which the dev server keeps current with `vite build --watch` alongside itself. Each save rebuilds it. |
| `'off'` | Nothing: the app shows that the dev server is unreachable. |

Set it with the `nativescriptDevServer` plugin in any Vite config:

```ts
import { defineConfig, mergeConfig } from 'vite';
import { nativescriptDevServer, typescriptConfig } from '@nativescript/vite';

export default defineConfig(({ mode }) =>
	mergeConfig(typescriptConfig({ mode }), {
		plugins: [nativescriptDevServer({ offlineFallback: 'build' })],
	}),
);
```

Every flavor config, including a framework package's, takes it in its `baseConfig` option too
(`typescriptConfig({ mode }, { baseConfig: { offlineFallback: 'build' } })`), and
`--env.offlineFallback=<value>` or `NS_VITE_OFFLINE_FALLBACK=<value>` override it for a run.

### Warming up lazy routes

The dev server compiles what the app loads at startup before it launches. A lazy route,
which the app loads with `import()`, is compiled the first time the app opens it, and that
can take seconds for a large one. List the files those imports load to have them compiled
in the background, along with everything they statically import:

```ts
typescriptConfig({ mode }, { baseConfig: { warmupAfterLaunch: ['src/app/settings/settings.routes.ts'] } });
```

`nativescriptDevServer({ warmupAfterLaunch: [...] })` takes the same list. Paths are relative
to the Vite root. A route's own lazy imports aren't followed, so list those too.

The files are compiled one at a time, in order, after the app has launched and only once
the device has requested nothing for half a second. Put the ones you open most first. Prefer
this to Vite's `server.warmup`, which runs before the launch and delays it.

## Custom HMR sessions

The CLI picks the dev-server settings for each session on its own:

- **Port** — the first free port at or above `NS_HMR_PORT` (default `5173`),
  the same way `vite` moves off a busy port. Whatever it picks is in every
  device's `dev-server.json`, bound by the dev server and (on Android)
  tunnelled with `adb reverse`, so all three always agree.
- **Staging directory** — `.ns-vite-build/<platform>`, so iOS and Android
  builds never overwrite each other's output.

Both can be pinned explicitly:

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

Each session gets its own port and staging directory.

### Advanced: running `vite serve` yourself

The dev server is just `vite serve -- --env.<platform> --env.hmr`. You can run
it standalone for diagnostics, but do **not** run it alongside `ns run`/`ns debug`
for the same platform — both would try to bind the same port. CLI-managed is the
supported default.

## Modules that can't run twice (`import.meta.hot.decline()`)

When an edit reaches the app entry, the entry and the modules between it and the
edit are evaluated again in the same process. Application events that fire once
per process, such as `launch` and `ready`, don't fire again, so the new copy of a
module that sets itself up in one of them never does:

```ts
import { Application } from '@nativescript/core';

export let analytics: Analytics;
Application.on('launch', () => (analytics = new Analytics()));

import.meta.hot?.decline();
```

`decline()` restarts the app instead of applying an update that would evaluate the
module again, whether you edited the module or something it imports. The module
doesn't need `accept()` as well.

To type `decline()` and the NativeScript HMR events (`nativescript:beforeRerun`,
`nativescript:beforeReboot`, …), list `@nativescript/vite/client` in
`compilerOptions.types`:

```json
{ "compilerOptions": { "types": ["@nativescript/vite/client"] } }
```

It includes `vite/client`, so remove `vite/client` from `types` and from any
`/// <reference types="vite/client" />`. Where the app and `@nativescript/vite`
have separate copies of `vite`, as pnpm may install them, TypeScript uses the copy
it finds first, and only the one behind `@nativescript/vite/client` has these types.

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
import { reactConfig } from '@nativescript/vite/react';
import { solidConfig } from '@nativescript/vite/solid';
import { svelteConfig } from '@nativescript/vite/svelte';
import { vueConfig } from '@nativescript/vite/vue';
```

### Svelte

`svelteConfig` builds Svelte 5 apps (Svelte 5.59+ for `@nativescript-community/svelte-native` 5, which uses Svelte's custom renderer API). Install the compiler plugin alongside it:

```sh
npm i -D @sveltejs/vite-plugin-svelte svelte
```

Compiler options and preprocessors are read from the project's `svelte.config.js` by `@sveltejs/vite-plugin-svelte`, so the `experimental.customRenderer` and `preprocess` entries svelte-native documents go there, not in the Vite config. The helper resolves `svelte` to its client runtime (`svelte-custom-renderer` condition) and adds `.svelte` / `.<platform>.svelte` to the resolved extensions.

- **Svelte 4 is not supported.** The helper reads the `svelte` version installed in the project and stops with an error for anything below 5: the only `@sveltejs/vite-plugin-svelte` line that compiles Svelte 4 (3.x) requires Vite 5. Keep Svelte 4 projects on `@nativescript/webpack`.
- **HMR is not supported yet.** Run with `--no-hmr` (`ns debug ios --no-hmr`); the helper stops with an error when an HMR session is requested. A package that registers a `svelte` flavor through `registerFrameworkFlavor` lifts this.

Angular's flavor ships in its own package, [`@nativescript/vite-angular`](https://github.com/NativeScript/angular/tree/main/packages/vite-angular):

```ts
import { angularConfig } from '@nativescript/vite-angular';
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

The config is read through the NativeScript CLI. With CLI 9.2 or later it can also be a
function, wrapped in `defineConfig` from `nativescript`, and gets the same arguments here as
in the CLI.

3) Enjoy Vite.

### Dependency configs (`nativescript.vite.mjs`)

A dependency listed in the app's `package.json` can ship a `nativescript.vite.mjs` at its
root (`@nativescript/tailwind` does, for its PostCSS chain). The flavor configs apply each
one, in dependency order, as their last step, and return the result.

Its default export is either a Vite config, which is merged in, or a function. The function
gets the config built so far (the flavor's whole config, plus what earlier dependencies
applied) and what the build is for. Like a Vite plugin's `config` hook, it can change that
config in place, to remove or replace what merging can't, and it can return a config to
merge:

```js
// nativescript.vite.mjs
export default (config, { mode, platform, hmr, flavor }) => {
	config.resolve.conditions = config.resolve.conditions.filter((condition) => condition !== 'browser');
	return { define: { __MY_PLUGIN_PLATFORM__: JSON.stringify(platform) } };
};
```

Its plugins go at the end of the plugin list; one that must run earlier sets `enforce: 'pre'`.

The file is loaded synchronously while the flavor config runs, so it can't use a top-level
`await`; the build stops with an error naming the dependency. Async work belongs in a plugin
hook.

Your `vite.config` gets the final config, so it has the last word on all of it:

```ts
import { defineConfig, type PluginOption } from 'vite';
import { typescriptConfig } from '@nativescript/vite/typescript';

export default defineConfig(({ mode }) => {
	const config = typescriptConfig({ mode });
	config.define = { ...config.define, __MY_FLAG__: 'true' };
	// Drop a plugin a dependency adds:
	config.plugins = (config.plugins as PluginOption[]).flat(Infinity as 1).filter((plugin: any) => plugin?.name !== 'some-dependency-plugin');
	return config;
});
```

`mergeConfig(typescriptConfig({ mode }), { ... })` works the same way: your values win.

As in Vite, nothing is copied for you: `mergeConfig` shares nested objects between the configs
it merges and its result. Each flavor config call builds a new config, but an object that a
dependency's `nativescript.vite.mjs` creates once, outside its function, is shared by every call,
and your config is evaluated again when the dev server restarts. So change nested values with
`mergeConfig`, or by replacing them, rather than in place:

```ts
// Adds the plugin again on each restart if the dependency shares the array:
config.css.postcss.plugins.push(myPlugin);

// Safe:
return mergeConfig(config, { css: { postcss: { plugins: [myPlugin] } } });
```

A dependency avoids this by exporting a function that creates its objects on each call.

To choose which dependencies' configs apply, pass `dependencyConfigs` in the flavor config's `baseConfig` option.
Left-out dependencies' files aren't loaded at all:

```ts
typescriptConfig({ mode }, { baseConfig: { dependencyConfigs: { exclude: ['some-plugin'] } } }); // all but these
typescriptConfig({ mode }, { baseConfig: { dependencyConfigs: { include: ['@nativescript/tailwind'] } } }); // only these
typescriptConfig({ mode }, { baseConfig: { dependencyConfigs: { scope: 'workspace' } } }); // the workspace's too
typescriptConfig({ mode }, { baseConfig: { dependencyConfigs: false } }); // none
```

| Option | Meaning |
|--------|---------|
| `scope` | Whose `package.json` files are read for `dependencies` and `devDependencies`: the app's (`'app'`, the default), or with `'workspace'` the app's, then each one above it up to the monorepo's root. Use `'workspace'` when plugins are declared at the root of a monorepo. Outside one, both are the same. |
| `include` | Exactly these packages apply, in this order, whether or not any `package.json` lists them. They are looked up in `node_modules` from the app's directory upwards. One that isn't installed stops the build, and one without a `nativescript.vite.mjs` gives a warning. Can't be combined with `scope`. |
| `exclude` | These packages are left out, even when `include` names them. |

A config built on `baseConfig` from `@nativescript/vite/framework` passes the same
`dependencyConfigs` to `baseConfig`.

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

### `ns:native` imports

An `ns:native/<platform>/<namespace>` module only has a default export: the namespace, whose members resolve when they're read. Named and namespace imports of it are rewritten to that default export, with each use reading the member where it is evaluated, so a use that never runs never resolves anything:

```ts
import { UIView } from 'ns:native/ios/UIKit';
if (false) new UIView();
// becomes
import __ns_UIKit from 'ns:native/ios/UIKit';
if (false) new __ns_UIKit.UIView();
```

Re-exports (`export { UIView } from 'ns:native/ios/UIKit'`) and exported imports become `export const` declarations, which resolve when the module evaluates. `export * from` a namespace fails the build.

### Runtimes without `ns:interop` / `ns:native`

``--env.legacyInterop` (or the `nativescriptLegacyInterop({ platform })` plugins, listed before `nativescriptBuiltinModules`)` compiles code written against `ns:interop` and `ns:native` for runtimes that don't provide those modules:

- A class decorated with `ns:interop`'s `NativeClass` becomes the global `@NativeClass` form. Its `name` and `android.interfaces` become `@JavaProxy` and `@Interfaces` on Android. Its `ios.protocols` and `ios.exposedMethods` become the `ObjCProtocols` and `ObjCExposedMethods` statics, and its `name` becomes the `ObjCClassName` static, which the napi Apple runtime reads and the iOS 9.x runtime ignores. `super(options)` passes `options[initializer.args]` to the native constructor.
- Imports of `ns:native/<platform>/<namespace>` and string-literal `namespace`/`resolve`/`tryResolve` calls read the native globals, such as `android.view.View` or `UIView`.
- `ns:interop` exports read the global `interop`, and `initializer` holds two `Symbol.for` keys shared by every module.

Compiled code, such as published plugins and Angular output, gets the same treatment. A class compiled with `experimentalDecorators` (`X = __decorate([NativeClass(...)], X)`), compiled with standard decorators, or wrapped in a `NativeClass(...)(class ...)` call becomes an ES5 class in the global form. Code that uses the global `NativeClass` is left as it is.

A use with no global equivalent fails the build, for example a dynamic `import('ns:native/...')` or a non-literal `resolve()`.

NativeScript 9.x and the napi runtimes don't run a native class's constructor when native code creates the instance, so its field initializers don't run either. On Android, a class with a `name` (`@JavaProxy`) can't be defined in a worker, where `JavaProxy` doesn't exist.

### Runtime `require`

`__non_webpack_require__` is the runtime's own `require`, created with `createRequire('app:///')` from `node:module`. It is the same in dev and in builds. Specifiers reach the runtime unchanged and resolve from the app root on the device, as under webpack: a relative path is relative to where the bundle lives, not to the source file.

New code that needs a runtime `require` should create one:

```ts
import { createRequire } from 'node:module';

const require = createRequire('app:///');
```

`app:///` is the app root, so `app:///x` is the same file as `~/x`.

Bundled CommonJS dependencies can call `require()` with a specifier the bundler can't resolve at build time. In a build, every chunk with such a call gets its own `require` from `createRequire('app:///')`, so these calls also resolve from the app root. In an HMR dev session they reach the runtime's global `require`, which resolves from the app root too. Set `NS_VITE_STRICT_REQUIRE=1` to make them throw instead: the session then replaces the runtime's global `require` with one that throws for anything but the runtime's `ns:` and `node:` builtins, which it passes to the runtime's own `require` with a warning, once per specifier. Builtins resolve the same from any base, so tools that evaluate `require("ns:runtime")` in the app, such as DevTools, keep working.

### Unicode properties in regular expressions

The runtimes' V8 has no Unicode data, so a regular expression literal like `/\p{L}/u` is a syntax error that keeps the whole bundle from loading. The config writes such properties out as character ranges, in your code and in dependencies. Each use adds to the bundle: `\p{L}` about 9.5 kB, or 3 kB compressed.

Two forms stay unsupported: patterns built at runtime, like `new RegExp('\\p{L}', 'u')`, and properties that match several characters, like `\p{RGI_Emoji}`.

### Non-ASCII property names

In names, the runtimes' V8 accepts only the letters of Unicode 7.0 (2014), and none above U+FFFF. `é` and `漢` work, but `𝔷` and newer letters such as `Ꟁ` are a syntax error that keeps the whole bundle from loading. As strings they all work, but the minifier turns `{ 'Ꟁ': 1 }` into `{Ꟁ:1}`. In minified output the config quotes every non-ASCII property name again, for object and class members, destructuring and property access.

Other names the minifier doesn't shorten, such as globals and labels, can't be quoted. The build warns about each one with a character above U+FFFF. It doesn't warn about newer letters below that, so use older letters or ASCII there.

For a runtime that has Unicode data, turn both off with `typescriptConfig({ mode }, { baseConfig: { expandUnicodeProperties: false } })`, or the same option of your flavor's config.

### Build output

A build (release, or a `--no-hmr` run) writes these files at the app root:

- `bundle.mjs`, the entry.
- In development builds, `tns_modules/inspector_modules.mjs`, core's DevTools support. Only debuggable apps load it, before `bundle.mjs`.
- Chunks as flat files next to `bundle.mjs`: `<name>-<hash>.mjs` in release builds, `<name>.mjs` in development builds, where a rebuild replaces them.
- Workers as `<name>-<hash>.mjs` next to them.
- On Android, custom `Activity` and `Application` components as `<name>.mjs`.
- Other emitted assets, such as images imported from JS, in `bundle-assets/`.
- The app's `assets/` and `fonts/` folders (in the app source folder, e.g. `src/`), copied as-is.

Built code references workers and assets with URLs relative to `import.meta.url`, e.g. `new URL('x.worker-<hash>.mjs', import.meta.url)`. The output does not depend on where it is installed, so it keeps working when it is moved as a whole, for example by an OTA update.

### Minification

Release builds are minified with the same choices as `@nativescript/webpack`, in the app and in workers: `console` calls are removed, and functions and classes keep their `name`. To change that, set Rolldown's `output.minify` options for each; they are merged over the defaults:

```ts
const output = { minify: { compress: { dropConsole: false } } };

export default defineConfig(({ mode }): UserConfig => {
	return mergeConfig(typescriptConfig({ mode }), {
		build: { rolldownOptions: { output } },
		worker: { rolldownOptions: { output } },
	});
});
```

`build: { minify: false }` turns minification off for both.

### Copying other files

The `assets/` and `fonts/` folders are copied with [`vite-plugin-static-copy`](https://github.com/sapphi-red/vite-plugin-static-copy). To ship other files, such as fonts or images kept in a shared folder outside the app, add your own `viteStaticCopy()` to the config. `dest` is relative to the app root on the device:

```ts
import { defineConfig, mergeConfig, UserConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import { typescriptConfig } from '@nativescript/vite/typescript';

export default defineConfig(({ mode }): UserConfig => {
	return mergeConfig(typescriptConfig({ mode }), {
		plugins: [
			viteStaticCopy({
				// `stripBase` drops the source folders from the copied path: ../../libs/shared/fonts → 3.
				targets: [{ src: '../../libs/shared/fonts/*', dest: 'fonts', rename: { stripBase: 3 } }],
				watch: { reloadPageOnChange: true },
			}),
		],
	});
});
```

Every `viteStaticCopy()` in the config copies into builds and HMR dev sessions alike. In an HMR session the dev server runs the copies into the directory the CLI syncs to the device (`.ns-vite-build/<platform>`), rather than serving the files over HTTP as it would for a browser. The session starts by emptying that directory, except the offline copy in `ns-vite-dev-snapshot/`. From then on, every file in it goes to the device, including files a target with an absolute `dest` writes there. As in a build, a target that writes outside it doesn't reach the device.

With `watch.reloadPageOnChange`, a change to a copied file copies it again, syncs the changed and deleted files to the device, and then restarts the app. Without it, `vite-plugin-static-copy` reports no change, and the change reaches the device at the next `ns run`. Other copy plugins run only in builds (`--no-hmr` and release).

### CSS

`url()` in CSS is never rewritten, in dev or in builds. Core resolves it on the device, so `url(~/assets/x.png)` loads the copied `assets/x.png` at runtime.

The app's PostCSS config (`postcss.config.*`, `package.json#postcss`, or an inline `css.postcss` object in the Vite config) is loaded and merged with ours. Plugins run in this order:

1. The platform-aware `postcss-import`, when it resolves and the app's config has no `postcss-import` of its own.
2. The app's plugins, in order.
3. Our plugin that keeps `url()` as written.

Editing the PostCSS config restarts the dev server.

### Workers

```ts
const worker = new Worker(new URL('./x.worker.ts', import.meta.url));
```

This works in dev and in builds. The runtime reads the module format from the file, so the `type` option is not needed.

In an HMR session, an edit to a worker, or to anything it imports, restarts the app. Any other edit leaves running workers alone, as Vite does on the web, so stop the ones the updated code creates again. If a component or service owns the worker, stop it where the framework destroys that owner, such as `ngOnDestroy` or `onUnmounted`. If a module owns it, stop it before the module runs again:

```ts
import.meta.hot?.on('nativescript:beforeRerun', () => worker.terminate());
```

`hot.dispose` is not enough there, because it only runs for the module that accepts the update. To type the event, list `@nativescript/vite/client` in `compilerOptions.types`.

With `typescriptConfig({ mode }, { baseConfig: { terminateWorkersOnRerun: true } })`, or the same option of your flavor's config, the workers a module created with `new Worker(new URL('…', import.meta.url))` are terminated for you before that module runs again. They get no chance to clean up first, and a worker whose module doesn't run again keeps running.

#### Sharing code between workers and the app

By default, a build bundles each worker on its own, so whatever a worker has in common with the app or with another
worker ships again in each of them. With `shareWorkerChunks`, workers are entries of the app's build instead, and import
the code they have in common from the same files:

```ts
export default defineConfig(({ mode }) => typescriptConfig({ mode }, { baseConfig: { shareWorkerChunks: true } }));
```

Every flavor config takes it in its `baseConfig` option, and `--env.shareWorkerChunks=<true|false>` or
`NS_VITE_SHARE_WORKER_CHUNKS=<true|false>` override it for a run. It has no effect on the dev server. Use it with
version 9.2 or later of the runtimes.

The app gets smaller, but each worker loads somewhat more code: an export that only the app uses stays in a file the
worker imports too. It saves no memory, as each worker still evaluates its own copy of the modules.

What changes for workers in the build:

- `worker.format`, `worker.plugins` and `worker.rolldownOptions` don't apply to them; the app's `plugins` and `build`
  options do. The build warns about the ones you set.
- Code that tree shaking removed from a worker's own bundle stays if the app uses it, along with its side effects. For
  example, `@nativescript/core/globals` imports `Application` and the UI builder. A release build now loads and evaluates
  them, about 300 kB, in each worker that imports the globals, as a development build does.
- A worker is emitted even if the code that starts it is tree-shaken.
- `?worker&inline` imports, and URLs with a query of their own, still get a separate bundle.

It also applies Rolldown's `strictExecutionOrder` to the whole app, to keep modules running in the order they are
imported. If `build.rolldownOptions.output` groups chunks, each group needs `entriesAware: true` so that no app code ends
up in workers. Otherwise, or with code splitting off, the build warns and bundles the workers separately.

## Explore More

Check out the [NativeScript Vite documentation](https://docs.nativescript.org/configuration/vite) for more configuration options and features.

<p align="center">
  <a href="https://nativescript.org">
    <img alt="NativeScript" src="https://raw.githubusercontent.com/NativeScript/artwork/main/logo/export/NativeScript_Logo_Dark_Transparent.png" width="100"/>
  </a>
</p>

<h1 align="center">@nativescript/webpack</h1>

<p align="center">
  <b>Webpack configuration for NativeScript apps.</b>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@nativescript/webpack"><img src="https://img.shields.io/npm/v/@nativescript/webpack.svg" alt="npm version"></a>
  <a href="https://github.com/NativeScript/NativeScript/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="license"></a>
  <a href="https://www.npmjs.com/package/@nativescript/webpack"><img src="https://img.shields.io/npm/dm/@nativescript/webpack.svg" alt="downloads"></a>
</p>

<p align="center">
  <a href="https://docs.nativescript.org/configuration/webpack">Documentation</a> · 
  <a href="https://docs.nativescript.org/setup/">Environment Setup</a> · 
  <a href="https://github.com/NativeScript/NativeScript/blob/main/tools/notes/CONTRIBUTING.md">Contribute</a> · 
  <a href="https://nativescript.org/discord">Community</a>
</p>

---

All NativeScript applications are bundled using webpack. This package provides the required configuration to build NativeScript apps with flexibility to customize as needed.

## 📦 Installation

```bash
npm install @nativescript/webpack --save-dev
```

## 🚀 Quick Start

All new projects come with a base `webpack.config.js` that's pre-configured:

```js
const webpack = require('@nativescript/webpack')

module.exports = (env) => {
  webpack.init(env)

  // Learn how to customize:
  // https://docs.nativescript.org/webpack

  return webpack.resolveConfig()
}
```

## ✨ Features

- **Auto-discovery**: Automatically detects your project type (TypeScript, Angular, Vue, React, Svelte)
- **Hot Module Replacement**: HMR enabled by default for faster development
- **DotEnv Support**: Built-in support for `.env` files to manage environment variables
- **Bundle Analysis**: Generate bundle reports with `--env.report`
- **Production Optimization**: Minification with Terser in production mode

## 🔧 Global Variables

Useful globally available variables in your app:

| Variable | Description |
|----------|-------------|
| `__DEV__` | `true` when building in development mode |
| `global.isAndroid` / `__ANDROID__` | `true` when platform is Android |
| `global.isIOS` / `__IOS__` | `true` when platform is iOS |
| `global.isVisionOS` / `__VISIONOS__` | `true` when platform is visionOS |
| `global.__APPLE__` | `true` when platform is iOS or visionOS |

## 📚 API

### Core Methods

| Method | Description |
|--------|-------------|
| `webpack.init(env)` | Initialize the internal env object (required) |
| `webpack.useDependencyConfigs(setting)` | Choose which [dependencies' configs](#dependency-configs-nativescriptwebpackjs) apply |
| `webpack.chainWebpack(chainFn)` | Add chain functions to modify config |
| `webpack.mergeWebpack(obj)` | Merge objects into the final config |
| `webpack.resolveConfig()` | Resolve the final webpack configuration |

### Dependency configs (`nativescript.webpack.js`)

A dependency listed in the app's `package.json` can ship a `nativescript.webpack.js` at its root, which is applied when the config is resolved. To choose which ones apply, call `webpack.useDependencyConfigs()` after `webpack.init(env)` and before resolving the config:

```js
webpack.useDependencyConfigs({ exclude: ['some-plugin'] }); // all but these
webpack.useDependencyConfigs({ include: ['@nativescript/tailwind'] }); // only these
webpack.useDependencyConfigs({ scope: 'workspace' }); // the workspace's too
webpack.useDependencyConfigs(false); // none
```

| Option | Meaning |
|--------|---------|
| `scope` | Whose `package.json` files are read for `dependencies` and `devDependencies`: the app's (`'app'`, the default), or with `'workspace'` the app's, then each one above it up to the monorepo's root. Use `'workspace'` when plugins are declared at the root of a monorepo. Outside one, both are the same. |
| `include` | Exactly these packages apply, in this order, whether or not any `package.json` lists them. They are looked up in `node_modules` from the app's directory upwards. One that isn't installed stops the build, and one without a `nativescript.webpack.js` gives a warning. Can't be combined with `scope`. |
| `exclude` | These packages are left out, even when `include` names them. |

Like the functions given to `webpack.chainWebpack()`, the setting is used once, by the next config that is resolved.

### Runtime builtin modules (`ns:` / `node:`)

The NativeScript runtimes provide builtin modules under the `ns:` scheme (`ns:util`, `ns:module`, `ns:worker_threads`, …) and resolve them themselves. `NativeScriptBuiltinModulesPlugin` leaves every `ns:` import as-is in the bundle, including modules added in future runtime versions.

Customize it with webpack-chain. For example, to also use the runtime's `node:` shims (only list the ones your runtime version ships; other `node:` imports fail the build):

```js
const { NormalModuleReplacementPlugin } = require('webpack');

webpack.chainWebpack((config) => {
	config.plugin('NativeScriptBuiltinModulesPlugin').tap(() => [
		{ include: [/^ns:/, 'node:worker_threads'] },
	]);

	// libraries often import the bare name
	config
		.plugin('ForwardWorkerThreads')
		.use(NormalModuleReplacementPlugin, [/^worker_threads$/, 'node:worker_threads']);
});
```

To polyfill a builtin instead (e.g. for a runtime that doesn't ship it), redirect it with a replacement plugin. The builtin check runs after replacement plugins, so the polyfill gets bundled:

```js
webpack.chainWebpack((config) => {
	config
		.plugin('PolyfillNsUrl')
		.use(NormalModuleReplacementPlugin, [/^ns:url$/, require.resolve('./polyfills/ns-url.js')]);
});
```

`resolve.alias` doesn't apply here: webpack treats `ns:util` as a URL scheme and skips resolution.

### `@NativeClass`

Classes decorated with the global `@NativeClass` are downleveled to the ES5 form the runtimes and the Android static binding generator read before any compiler runs, so the project can compile its TypeScript or JavaScript with ts-loader, babel-loader, swc-loader or esbuild-loader. Angular's compiler output is downleveled again after `@ngtools/webpack`. This needs Node 20.19+ or 22.12+.

A class the downlevel can't express fails the build: private accessors, `accessor` fields, decorators on computed members, compound assignments to a private field (`this.#x += 1`), and a `super()` call that isn't a statement directly in the constructor body.

`--env.nativeESClasses` (or `NS_NATIVE_ES_CLASSES=1`) skips the downlevel on Apple platforms, for runtimes that register ES classes extending native types themselves and provide the global `NativeClass` decorator. `NS_NATIVE_ES_CLASSES=0` or `false` turns it off even when the flag is passed. Android always gets the downlevel, which the static binding generator reads. It can't be combined with `--env.legacyInterop`, which needs the downlevel.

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

``--env.legacyInterop`` compiles code written against `ns:interop` and `ns:native` for runtimes that don't provide those modules:

- A class decorated with `ns:interop`'s `NativeClass` becomes the global `@NativeClass` form. Its `name` and `android.interfaces` become `@JavaProxy` and `@Interfaces` on Android. Its `ios.protocols` and `ios.exposedMethods` become the `ObjCProtocols` and `ObjCExposedMethods` statics, and its `name` becomes the `ObjCClassName` static, which the napi Apple runtime reads and the iOS 9.x runtime ignores. `super(options)` passes `options[initializer.args]` to the native constructor.
- Imports of `ns:native/<platform>/<namespace>` and string-literal `namespace`/`resolve`/`tryResolve` calls read the native globals, such as `android.view.View` or `UIView`.
- `ns:interop` exports read the global `interop`, and `initializer` holds two `Symbol.for` keys shared by every module.

Compiled code, such as published plugins and Angular output, gets the same treatment. A class compiled with `experimentalDecorators` (`X = __decorate([NativeClass(...)], X)`), compiled with standard decorators, or wrapped in a `NativeClass(...)(class ...)` call becomes an ES5 class in the global form. Code that uses the global `NativeClass` is left as it is.

A use with no global equivalent fails the build, for example a dynamic `import('ns:native/...')` or a non-literal `resolve()`.

NativeScript 9.x and the napi runtimes don't run a native class's constructor when native code creates the instance, so its field initializers don't run either. On Android, a class with a `name` (`@JavaProxy`) can't be defined in a worker, where `JavaProxy` doesn't exist.

## 🎛️ CLI Flags

| Flag | Description |
|------|-------------|
| `--no-hmr` | Disable Hot Module Replacement |
| `--env.production` | Enable production mode with minification |
| `--env.report` | Generate bundle analysis report |
| `--env.verbose` | Print verbose logs and internal config |
| `--env.e2e` | Enable E2E mode (enables `testID` property) |
| `--env.legacyInterop` | Compile `ns:interop`/`ns:native` for runtimes without them |
| `--env.nativeESClasses` | Leave `@NativeClass` classes to runtimes with native ES class support (Apple platforms) |

## 📖 Documentation

For complete documentation including configuration examples, visit the [webpack configuration guide](https://docs.nativescript.org/configuration/webpack).

## 📄 License

[MIT licensed](https://github.com/NativeScript/NativeScript/blob/main/LICENSE).

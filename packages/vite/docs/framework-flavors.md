---
title: Framework flavors — shipping HMR for your own framework
description: How a JS framework ships NativeScript Vite support as its own package with registerFrameworkFlavor, baseConfig and the framework's own Vite plugin.
---

# Framework flavors

`@nativescript/vite` has built-in flavors for TypeScript and JavaScript only. A framework registers its flavor from its own package, under its own npm scope, with no change to `@nativescript/vite`. This page is how. Angular, Octane, React, Solid, Svelte and Vue all work this way; the [reference](#reference) links their packages.

[[toc]]

## How HMR works

Dev mode speaks Vite's own HMR protocol. The device joins Vite's HMR WebSocket and runs a port of Vite's browser client. Every app module gets the standard `import.meta.hot` from `/@vite/client`. Updates are stock Vite payloads (`update` with `js-update`/`css-update`, `full-reload`, `prune`, custom events), produced by the framework's own Vite plugin.

A full reload re-evaluates every app-owned module in place (never `@nativescript/core` or other `node_modules` packages) and re-imports the entry. `hot.data` survives it.

So a flavor brings no HMR code of its own. Its framework's Vite plugin must emit stock Vite HMR payloads and use `import.meta.hot` in the code it generates, the same as it does for the web.

## What a flavor provides

| Part | Responsibility |
| --- | --- |
| **Config helper** | Calls `registerFrameworkFlavor`, wraps `baseConfig({ ...options.baseConfig, mode, flavor })`, adds the framework's Vite plugin, and returns the result through `applyDependencyConfigs`. |
| **`server`** (optional) | Dev server configuration: import-map specifiers, volatile URL patterns, the entry boundary, transform checks and gated events. |
| **`bootImports`** (optional) | Code the app's boot module runs before the app loads (Angular: the JIT compiler facade in dev). |
| **`servedPackages`** (optional) | Packages the dev server serves as they are instead of pre-bundling (Solid: libraries that publish JSX, which its compiler must see). |
| **`suppressLog`** (optional) | Drops warnings the framework's own tooling emits that aren't actionable. |

## Package layout

```
@my-framework/nativescript-vite/
├─ package.json        declares nativescript.vite
└─ src/index.ts        config helper + registerFrameworkFlavor
```

Declare the flavor in `package.json` so `nativescript-vite init` and flavor detection recognise the package:

```json
{
  "name": "@nativescript-community/vite-octane",
  "exports": {
    ".": { "import": "./dist/index.js", "types": "./dist/index.d.ts" }
  },
  "nativescript": {
    "vite": {
      "flavor": "octane",
      "config": { "import": "octaneConfig", "from": "@nativescript-community/vite-octane" }
    }
  }
}
```

`buildDependencies` (optional) lists packages `init` adds to the app's devDependencies, such as a compiler the framework's Vite plugin loads but doesn't depend on. Each is versioned from the first of its `versionFrom` app dependencies the app declares, else from the declaring package's `peerDependencies`:

```json
"buildDependencies": [{ "name": "@angular/build", "versionFrom": ["@angular-devkit/build-angular", "@angular/core"] }]
```

Detection reads `nativescript.vite` from each of the app's dependencies, in the app's `node_modules` (or the monorepo root's), and the first one that declares a flavor wins. It is consulted after the framework packages detection knows by name (`@nativescript/angular`, `nativescript-vue`, …) and before the TypeScript/JavaScript fallback. `config` is optional; with it, `npx nativescript-vite init` generates a `vite.config.mts` that calls the helper:

```ts
import { defineConfig } from 'vite';
import { octaneConfig } from '@nativescript-community/vite-octane';

export default defineConfig(({ mode }) => octaneConfig({ mode }));
```

## The config helper

```ts
// src/index.ts
import { mergeConfig, type UserConfig } from 'vite';
import { applyDependencyConfigs, baseConfig, getTypeCheckPlugins, registerFrameworkFlavor, type BaseConfigOptions, type TypeCheckControlOptions } from '@nativescript/vite/framework';
import { frameworkVitePlugin } from 'my-framework/vite-plugin'; // the framework's own Vite plugin

registerFrameworkFlavor({ flavor: 'octane' });

export interface OctaneConfigOptions extends TypeCheckControlOptions {
  baseConfig?: BaseConfigOptions;
}

export const octaneConfig = ({ mode }: { mode: string }, options: OctaneConfigOptions = {}): UserConfig => {
  const config = mergeConfig(baseConfig({ ...options.baseConfig, mode, flavor: 'octane', dependencyConfigs: 'last' }), {
    plugins: [...getTypeCheckPlugins('typescript', options.typeCheck), frameworkVitePlugin()],
  });
  return applyDependencyConfigs(config, { mode, flavor: 'octane', dependencyConfigs: options.baseConfig?.dependencyConfigs });
};
```

Register at module scope, before `baseConfig` runs. The flavor name must not be `typescript` or `javascript`. Registering the same name again replaces the definition.

Take the app's `BaseConfigOptions`, such as `offlineFallback` and `dependencyConfigs`, as a `baseConfig` option, the same in every flavor, and pass them on to `baseConfig`. A base option added in a later `@nativescript/vite` then works in your flavor without a change to it, and your own options never share names with them. Override one after the spread where the flavor needs to, as `dependencyConfigs` is here so that the app's choice goes to `applyDependencyConfigs` instead.

`applyDependencyConfigs` applies the app's dependency configs (`nativescript.vite.mjs`, such as `@nativescript/tailwind`'s) to the config. Call it last, on the whole config, so they see everything the flavor adds, and pass `dependencyConfigs: 'last'` to `baseConfig` so it leaves them to you. A flavor that doesn't still gets them, from `baseConfig`, but they don't see what it adds. Pass on the app's `dependencyConfigs`, which chooses the dependencies whose configs apply.

A flavor built on another flavor config instead of `baseConfig` passes the app's `baseConfig` options, with `dependencyConfigs: 'last'`, to that one, and applies them after its own additions:

```ts
const config = mergeConfig(typescriptConfig({ mode }, { baseConfig: { ...options.baseConfig, dependencyConfigs: 'last' } }), { plugins: [frameworkVitePlugin()] });
return applyDependencyConfigs(config, { mode, flavor: 'octane', dependencyConfigs: options.baseConfig?.dependencyConfigs });
```

`applyDependencyConfigs` leaves a config they were already applied to as it is, with a warning, since applying them again duplicates what they add. Each call to a flavor config builds a new config, but nested objects a dependency creates once are shared between them, so change those by merging or replacing, not in place.

`getTypeCheckPlugins` takes the *kind* of type-check, not the flavor name: `'typescript'` for a `.ts`/`.tsx` project.

A framework whose files need a `tsc` wrapper, such as `vue-tsc`, passes it to `getTscTypeCheckPlugins({ name, resolveBin }, options.typeCheck)`. The wrapper runs with `--noEmit --pretty -p <tsconfig> --moduleSuffixes <the platform's>`, follows the same switches, and is skipped with a warning when `resolveBin` returns `undefined`.

A flavor that runs its own checker (e.g. Angular's compiler) reads the switch with `resolveTypeCheckMode(options.typeCheck)` and the app's tsconfig with `getProjectTSConfigPath()`, so `--env.typecheck`, `NS_VITE_TYPECHECK` and the `typeCheck` option take the same values and precedence as in the built-in flavors. It returns `'error'` (fail the build on a type error), `'warn'` (report without failing) or `'off'` (no check); with nothing set it returns `'error'`, where the built-in TypeScript check instead follows the tsconfig's `noEmitOnError`.

When a TypeScript project imports `.tsrx` files and has `@tsrx/typescript-plugin` installed, the build-time checker delegates to `tsrx-tsc` so TSRX files are transformed for type checking. It runs `tsrx-tsc` against a generated tsconfig under `node_modules/.ns-vite/` that extends the project's tsconfig, lists only the files selected for the current NativeScript platform, and declares `tsrx.platform` for that platform (`ios` for visionOS and tvOS) so platform guards compile the way the build does. Without the plugin installed, `.tsrx` imports surface as unresolved modules in the regular check, with a hint to install it.

## Boot imports and log filters

`bootImports` returns code for the boot module, which runs it after `@nativescript/core`'s globals load and before core's `bundle-entry-points` and the app entry, in every build. It receives `{ platform, isDevMode, hmrActive }`. Dev pre-bundles the packages its static imports name.

```ts
registerFrameworkFlavor({
  flavor: 'angular',
  bootImports: ({ isDevMode }) => (isDevMode ? "import { publishFacade } from '@angular/compiler';\npublishFacade(globalThis);" : ''),
  suppressLog: (message) => message.includes('@analogjs/vite-plugin-angular') && message.includes('is not in the TypeScript program'),
});
```

`suppressLog` sees every warning the Vite logger prints, as text that may carry ANSI colors; return `true` to drop it.

## Served packages

Dev pre-bundles the app's dependencies, and user plugins don't run on a pre-bundle. `servedPackages` names the packages to leave out, so the dev server serves their files through the plugin pipeline. It receives `{ projectRoot, platform, dependencies }`, where `dependencies` is every package the app's `package.json` declares.

```ts
registerFrameworkFlavor({
  flavor: 'solid',
  // The optimizer would compile JSX as React's.
  servedPackages: ({ projectRoot, dependencies }) => dependencies.filter((name) => publishesSolidJsx(name, projectRoot)),
});
```

A flavor package names itself when one of its plugins resolves an import to a device module of its own by file. That file is served, so a pre-bundled entry boundary module sharing state with it would be a second instance.

## Device loader configuration (`server`)

Most flavors need none. Vite rewrites every bare import in the code it serves, so the device import map only matters for bare specifiers the device resolves itself at runtime, such as `import(name)` with a computed package name. It holds `@nativescript/core`, the package name of each of the app's `dependencies`, and `node:` builtins. When the framework needs more, pass a `FrameworkServerStrategy` whose `flavor` matches:

```ts
registerFrameworkFlavor({
  flavor: 'octane',
  server: {
    flavor: 'octane',
    importMapSpecifiers: () => ['my-framework'],
  },
});
```

| Member | Purpose | Example |
| --- | --- | --- |
| `importMapSpecifiers()` | Bare specifiers the device import map must carry beyond the app's `dependencies`. | `@nativescript-community/vite-vue`: `['nativescript-vue', 'vue']` |
| `volatilePatterns()` | URL substrings the runtime drops from its registry before every dynamic import of a matching URL, so each import re-fetches. | `@nativescript/vite-angular`: `['/@ng/component']` |
| `entryBoundary` | A `FrameworkEntryBoundary` (`{ module, dispose, settled? }`): the module and exports that turn an edit reaching the app entry into a soft reboot. Without one, such an edit gets Vite's `full-reload`. | TypeScript and JavaScript: `@nativescript/vite/hmr/frameworks/core/client/reboot.js` |
| `verifyTransform(module)` | Rejects a module whose transform succeeded but whose output can't run, before an update carrying it goes out. | `@nativescript/vite-angular`: a component its compiler gave up on |
| `gatedEvents` | Custom events held until the update of the same save has passed its compile check, and dropped when it failed. | `@nativescript/vite-angular`: `['angular:component-update']` |

## Checklist

- [ ] `registerFrameworkFlavor` runs at module scope, before `baseConfig({ flavor })`.
- [ ] The config helper takes a `baseConfig?: BaseConfigOptions` option and passes it to `baseConfig` with `dependencyConfigs: 'last'`, and returns its config through `applyDependencyConfigs`, last, with the app's `dependencyConfigs`.
- [ ] The config helper adds the framework's own Vite plugin, and that plugin emits stock Vite HMR payloads and uses `import.meta.hot`.
- [ ] `package.json` declares `nativescript.vite.flavor` (+ `config` for `init`).
- [ ] `server`, if set, has the same `flavor` and only the members the framework needs.
- [ ] On a device: a component edit applies in place, and an edit nothing accepts triggers a full reload.

## Reference

- `@nativescript/vite/framework` — `registerFrameworkFlavor`, `getFrameworkFlavor`, `isBuiltInFlavor`, `baseConfig`, `applyDependencyConfigs`, `getTypeCheckPlugins`, `getTscTypeCheckPlugins`, `resolveTypeCheckMode`; types `DependencyConfigContext`, `DependencyConfigsOptions`, `DependencyConfigsSetting`, `DependencyViteConfig`, `BaseConfigOptions`, `FrameworkFlavorDefinition`, `FrameworkBootContext`, `FrameworkDependencyContext`, `FrameworkServerStrategy`, `FrameworkEntryBoundary`, `TypeCheckControlOptions`, `TypeCheckSetting`, `TypeCheckFlavor`, `TypeCheckMode`, `TscTypeChecker`.
- Project layout helpers, so a flavor's plugins agree with the NativeScript build: `getCliFlags`, `resolvePlatform`, `resolveVerboseFlag`, `getMonorepoWorkspaceRoot`, `getPackageJson`, `getProjectRootPath`, `findPackageInNodeModules`, `getProjectTSConfigPath`, `getProjectAppPath`, `getProjectAppRelativePath`, `resolveProjectMainEntryPath`, `viteUrlForFile`.
- `FrameworkFlavorDefinition` = `{ flavor; server?: FrameworkServerStrategy; bootImports?(context); servedPackages?(context); suppressLog?(message) }`, documented in `hmr/framework-flavors.ts`.
- `FrameworkServerStrategy` = `{ flavor; importMapSpecifiers?(); volatilePatterns?(); entryBoundary?; verifyTransform?(); gatedEvents? }`, documented in `hmr/server/framework-strategy.ts`.
- Worked examples: [`@nativescript/vite-angular`](https://github.com/NativeScript/angular/tree/main/packages/vite-angular), and in `@nativescript-community`, [`vite-octane`](https://github.com/nativescript-community/octane/tree/main/packages/vite-octane), [`vite-react`](https://github.com/nativescript-community/react/tree/main/packages/vite-react), [`vite-solid`](https://github.com/nativescript-community/solid-js/tree/main/packages/vite-solid), [`vite-svelte`](https://github.com/nativescript-community/svelte-native/tree/master/packages/vite-svelte), [`vite-vue`](https://github.com/nativescript-vue/nativescript-vue/tree/main/packages/vite-vue).

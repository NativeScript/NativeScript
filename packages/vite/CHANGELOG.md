## 8.4.1 (2026-12-23)

### 🚀 Features

- **vite:** expand unicode properties in regular expression literals ([#11831](https://github.com/NativeScript/NativeScript/pull/11831))

### 🩹 Fixes

- **vite:** keep unitless css sizes in release builds ([#11830](https://github.com/NativeScript/NativeScript/pull/11830))

### ❤️ Thank You

- James Prevett

## 8.4.0 (2026-12-22)

### 🚀 Features

- **vite,webpack:** choose which dependencies' bundler configs apply ([#11816](https://github.com/NativeScript/NativeScript/pull/11816))
- **vite:** sync the whole dev output, copies through sync-files ([ef2944ee2](https://github.com/NativeScript/NativeScript/commit/ef2944ee2))
- **vite:** offline fallback options, with a full-build fallback ([4f5cb4a88](https://github.com/NativeScript/NativeScript/commit/4f5cb4a88))
- **vite:** boot the last loaded app when the dev server is unreachable ([56e209788](https://github.com/NativeScript/NativeScript/commit/56e209788))
- ⚠️  **vite:** flavor configs return the final config, with chaining dependency configs ([#11782](https://github.com/NativeScript/NativeScript/pull/11782))
- **core:** support CSS cascade layers (@layer) ([#11462](https://github.com/NativeScript/NativeScript/pull/11462))
- **vite:** export type-check mode and tsconfig helpers from framework ([#11775](https://github.com/NativeScript/NativeScript/pull/11775))
- **vite:** tvOS platform support ([#11760](https://github.com/NativeScript/NativeScript/pull/11760))
- **webpack,vite:** ns:interop and ns:native support, with a legacy mode for runtimes without them ([#11755](https://github.com/NativeScript/NativeScript/pull/11755))
- ⚠️  **vite:** Angular flavor moves to @nativescript/vite-angular  [skip ci] ([#11736](https://github.com/NativeScript/NativeScript/pull/11736))
- ⚠️  **vite:** thin dev mode, the device as a standard Vite client ([#11650](https://github.com/NativeScript/NativeScript/pull/11650))

### 🩹 Fixes

- **vite:** read nativescript.config through the CLI ([#11822](https://github.com/NativeScript/NativeScript/pull/11822))
- **vite:** sync an emptied assets or fonts folder ([#11821](https://github.com/NativeScript/NativeScript/pull/11821))
- **vite:** make the dev strict global require opt-in, and let builtins through it ([#11810](https://github.com/NativeScript/NativeScript/pull/11810))
- **vite:** name the current option in the top-level await error ([#11809](https://github.com/NativeScript/NativeScript/pull/11809))
- **vite:** let a Vue HMR reboot re-register the entry's elements ([#11806](https://github.com/NativeScript/NativeScript/pull/11806))
- **vite:** keep the last offline snapshot while a module fails to load ([34c672a0e](https://github.com/NativeScript/NativeScript/commit/34c672a0e))
- **vite:** HMR dev sessions copy the config's static-copy targets to the device ([d5fbfafef](https://github.com/NativeScript/NativeScript/commit/d5fbfafef))
- **vite:** clear a full build's chunk directories from the offline snapshot ([a03efaeb4](https://github.com/NativeScript/NativeScript/commit/a03efaeb4))
- **vite:** keep project module suffix tiers in the type check ([#11729](https://github.com/NativeScript/NativeScript/pull/11729), [#11480](https://github.com/NativeScript/NativeScript/issues/11480))
- **vite:** require vite ^8.4.3 for CVE-2026-140097 ([#11774](https://github.com/NativeScript/NativeScript/pull/11774))
- **vite:** support Svelte 5 apps via @nativescript/vite/svelte ([#11671](https://github.com/NativeScript/NativeScript/pull/11671))
- **vite:** report failed watch builds to the CLI over IPC ([#11773](https://github.com/NativeScript/NativeScript/pull/11773))
- **vite:** resolve .visionos files before .ios for visionOS  [skip ci] ([#11750](https://github.com/NativeScript/NativeScript/pull/11750))
- **vite:** pre-bundle platform-main packages in dev ([#11741](https://github.com/NativeScript/NativeScript/pull/11741))
- **vite:** resolve app.scss and platform global stylesheets  [skip ci] ([#11739](https://github.com/NativeScript/NativeScript/pull/11739))
- **vite:** stylesheet imports in pre-bundles, one URL per platform-main package  [skip ci] ([#11737](https://github.com/NativeScript/NativeScript/pull/11737))
- **webpack,vite:** downlevel nested native classes and keep them on their own line ([#11686](https://github.com/NativeScript/NativeScript/pull/11686))

### ⚠️  Breaking Changes

- **vite:** flavor configs return the final config, with chaining dependency configs  ([#11782](https://github.com/NativeScript/NativeScript/pull/11782))
  a dependency's `nativescript.vite.mjs` can no longer use a
  top-level `await`; the build stops with an error naming it. A dependency
  config's values no longer override the app's own config."
  M	packages/vite/README.md
  M	packages/vite/configuration/base.ts
  M	packages/vite/configuration/bundler-context-served.spec.ts
  M	packages/vite/configuration/bundler-context-stylesheet.spec.ts
  A	packages/vite/configuration/flavor-dependency-configs.spec.ts
  M	packages/vite/configuration/javascript.ts
  M	packages/vite/configuration/react.ts
  M	packages/vite/configuration/solid.ts
  M	packages/vite/configuration/svelte.ts
  M	packages/vite/configuration/typescript.ts
  M	packages/vite/configuration/vue.ts
  M	packages/vite/docs/framework-flavors.md
  M	packages/vite/framework.ts
  M	packages/vite/helpers/app-components.spec.ts
  M	packages/vite/helpers/app-components.ts
  M	packages/vite/helpers/external-configs.spec.ts
  M	packages/vite/helpers/external-configs.ts
  M	packages/vite/index.ts
- **vite:** Angular flavor moves to @nativescript/vite-angular  [skip ci]  ([#11736](https://github.com/NativeScript/NativeScript/pull/11736))
  @nativescript/vite/angular is removed. Angular apps add
  @nativescript/vite-angular and import angularConfig from it. The optional
  peers @analogjs/vite-plugin-angular and @angular/build are dropped from
  @nativescript/vite.
  * fix(vite): pre-bundle an external flavor's entry boundary module
  The dev server adds the entry boundary import to the app entry at
  transform time, so the dependency scanner never sees it. Built-in
  boundaries live in @nativescript/vite, which is served, and Angular's
  used to be @nativescript/angular, which the app imports anyway. A
  flavor package's own boundary module (@nativescript/vite-angular/runtime)
  was discovered only when the device requested it, a re-optimization that
  reloads the app. It is now pre-bundled with the other unscanned imports
  when it is an installed package; a monorepo path alias to the flavor's
  source stays served, so it shares the app's instance of the framework.
  * chore(release): publish
  - project: vite 8.4.0-next.2
- **vite:** thin dev mode, the device as a standard Vite client  ([#11650](https://github.com/NativeScript/NativeScript/pull/11650))
  requires NativeScript CLI 9.2 and the 9.2 runtimes
  (@nativescript/ios, @nativescript/android) with the unified ESM/CommonJS
  loader; older runtimes and CLIs are not supported. The two-process dev mode
  is removed. Release output is bundle.mjs plus flat <name>-<hash>.mjs chunks
  at the app root, workers included, and CSS url() is no longer rewritten.
  Solid apps need Solid 2.0+ and @solidjs/vite-plugin (vite-plugin-solid and
  Solid 1 are not supported). React apps are detected by
  @nativescript-community/react, not react-nativescript.

### ❤️ Thank You

- Alec Larson @aleclarson
- Eduardo Speroni @edusperoni
- Nathan Walker
- NginxL

## 8.4.0-next.2 (2026-12-08)

### 🚀 Features

- ⚠️  **vite:** Angular flavor moves to @nativescript/vite-angular ([3b51ad12a](https://github.com/NativeScript/NativeScript/commit/3b51ad12a))
- ⚠️  **vite:** thin dev mode, the device as a standard Vite client ([#11650](https://github.com/NativeScript/NativeScript/pull/11650))

### 🩹 Fixes

- **vite:** pre-bundle an external flavor's entry boundary module ([d4ab291f5](https://github.com/NativeScript/NativeScript/commit/d4ab291f5))
- **webpack,vite:** downlevel nested native classes and keep them on their own line ([#11686](https://github.com/NativeScript/NativeScript/pull/11686))

### ⚠️  Breaking Changes

- **vite:** Angular flavor moves to @nativescript/vite-angular  ([3b51ad12a](https://github.com/NativeScript/NativeScript/commit/3b51ad12a))
  @nativescript/vite/angular is removed. Angular apps add
  @nativescript/vite-angular and import angularConfig from it. The optional
  peers @analogjs/vite-plugin-angular and @angular/build are dropped from
  @nativescript/vite.
- **vite:** thin dev mode, the device as a standard Vite client  ([#11650](https://github.com/NativeScript/NativeScript/pull/11650))
  requires NativeScript CLI 9.2 and the 9.2 runtimes
  (@nativescript/ios, @nativescript/android) with the unified ESM/CommonJS
  loader; older runtimes and CLIs are not supported. The two-process dev mode
  is removed. Release output is bundle.mjs plus flat <name>-<hash>.mjs chunks
  at the app root, workers included, and CSS url() is no longer rewritten.
  Solid apps need Solid 2.0+ and @solidjs/vite-plugin (vite-plugin-solid and
  Solid 1 are not supported). React apps are detected by
  @nativescript-community/react, not react-nativescript.

### ❤️ Thank You

- Eduardo Speroni @edusperoni
- Nathan Walker

## 8.0.24 (2026-11-24)

### 🩹 Fixes

- **vite:** apply plugins from dependency nativescript.vite.mjs configs ([#11669](https://github.com/NativeScript/NativeScript/pull/11669))

### ❤️ Thank You

- Nathan Walker

## 8.0.23 (2026-11-09)

### 🩹 Fixes

- **vite:** serve HMR app modules with source maps ([#11629](https://github.com/NativeScript/NativeScript/pull/11629))

### ❤️ Thank You

- Nathan Walker

## 8.0.22 (2026-11-09)

### 🚀 Features

- **webpack,vite:** keep ns: builtin module imports for the runtime  [skip ci] ([#11626](https://github.com/NativeScript/NativeScript/pull/11626))

### 🩹 Fixes

- **vite:** bundle the closures of dynamic imports in the HMR deps bundle  [skip ci] ([#11584](https://github.com/NativeScript/NativeScript/pull/11584))
- **vite:** resolve Solid runtime dev builds from package exports  [skip ci] ([#11628](https://github.com/NativeScript/NativeScript/pull/11628))
- **vite:** classify minified ESM deps chunks as ESM  [skip ci] ([#11622](https://github.com/NativeScript/NativeScript/pull/11622), [#11621](https://github.com/NativeScript/NativeScript/issues/11621))

### ❤️ Thank You

- Alec Larson @aleclarson
- Eduardo Speroni @edusperoni
- Nathan Walker
- Osei Fortune @triniwiz

## 8.0.21 (2026-10-22)

### 🩹 Fixes

- **vite:** recognize aliased default exports in link checks ([#11567](https://github.com/NativeScript/NativeScript/pull/11567))
- **vite:** preserve package imports during vendor bundling ([#11565](https://github.com/NativeScript/NativeScript/pull/11565))

### ❤️ Thank You

- Alec Larson @aleclarson

## 8.0.20 (2026-10-21)

### 🩹 Fixes

- **vite:** apply app.css before the app entry on HMR dev boots ([#11522](https://github.com/NativeScript/NativeScript/pull/11522))
- **vite:** keep source-only dependencies out of the HMR vendor bundle regardless of spec ([#11560](https://github.com/NativeScript/NativeScript/pull/11560))
- **vite:** resolve nested node_modules requests for install-linked dependencies ([#11559](https://github.com/NativeScript/NativeScript/pull/11559))
- **vite:** preserve Vue plugin imports and canonical runtime bridge ([#11555](https://github.com/NativeScript/NativeScript/pull/11555))
- **vite:** give HMR deps-bundle shims the named exports of CommonJS and minified ESM ([#11543](https://github.com/NativeScript/NativeScript/pull/11543))
- **vite:** keep `value: undefined` in HMR-served Vue scripts ([#11542](https://github.com/NativeScript/NativeScript/pull/11542))
- **vite:** keep the ?raw query on HMR imports ([#11541](https://github.com/NativeScript/NativeScript/pull/11541))
- **vite:** serve a plugin module under one URL whether imported or re-exported ([#11540](https://github.com/NativeScript/NativeScript/pull/11540))
- **vite:** emit the Android activity chunk under a stable name ([#11539](https://github.com/NativeScript/NativeScript/pull/11539))
- **vite:** keep the rules after @layer, @container and other at-rules css can't parse ([#11538](https://github.com/NativeScript/NativeScript/pull/11538))

### ❤️ Thank You

- Alec Larson @aleclarson
- Nathan Walker
- Osei Fortune @triniwiz
- Rafael Augusto @rafaelaugustos

## 8.0.19 (2026-10-12)

### 🩹 Fixes

- **vite:** Android release bundles keep the class names the binding generator reads ([#11516](https://github.com/NativeScript/NativeScript/pull/11516))

### ❤️ Thank You

- Nathan Walker

## 8.0.18 (2026-10-05)

### 🩹 Fixes

- **vite:** serve worker re-exports per module, not from the deps bundle ([#11504](https://github.com/NativeScript/NativeScript/pull/11504))

### ❤️ Thank You

- Osei Fortune @triniwiz

## 8.0.17 (2026-09-30)

### 🩹 Fixes

- **vite:** decode percent-encoded /ns/m request paths ([#11483](https://github.com/NativeScript/NativeScript/pull/11483))

### ❤️ Thank You

- Alec Larson @aleclarson

## 8.0.16 (2026-09-30)

### 🩹 Fixes

- **vite:** start HMR graph population after every plugin's configureServer ([#11479](https://github.com/NativeScript/NativeScript/pull/11479))

### ❤️ Thank You

- Nathan Walker

## 8.0.15 (2026-09-29)

### 🩹 Fixes

- **vite:** hot-update vue screens on plain .ts edits ([#11478](https://github.com/NativeScript/NativeScript/pull/11478))

### ❤️ Thank You

- Nathan Walker

## 8.0.14 (2026-09-29)

### 🩹 Fixes

- keep escaped commas inside CSS selectors ([#11463](https://github.com/NativeScript/NativeScript/pull/11463))
- **vite:** resolve a file before a same-named directory ([#11464](https://github.com/NativeScript/NativeScript/pull/11464))
- **vite:** evaluate transitively bundled deps on first use ([#11465](https://github.com/NativeScript/NativeScript/pull/11465))
- **vite:** decode dots in prebundled subpath specifiers ([#11466](https://github.com/NativeScript/NativeScript/pull/11466))
- **vite:** inline release bundle css with minified sentinel, in import order ([#11477](https://github.com/NativeScript/NativeScript/pull/11477))
- **vite:** resolve workspace css specs to /@fs before ?inline transform ([#11474](https://github.com/NativeScript/NativeScript/pull/11474))
- **vite:** mask comments before scanning module export names ([#11473](https://github.com/NativeScript/NativeScript/pull/11473))
- **vite:** serve pnpm-isolated transitive deps over /ns/m ([#11475](https://github.com/NativeScript/NativeScript/pull/11475))
- **vite:** route unvendored plugin-patterned deps through /ns/m HTTP ([#11459](https://github.com/NativeScript/NativeScript/pull/11459))

### ❤️ Thank You

- Alec Larson @aleclarson
- Nathan Walker
- Osei Fortune @triniwiz

## 8.0.13 (2026-09-25)

### 🩹 Fixes

- **vite:** android dev overlay improvements ([345acfc51](https://github.com/NativeScript/NativeScript/commit/345acfc51))

### ❤️ Thank You

- Nathan Walker

## 8.0.12 (2026-09-25)

### 🩹 Fixes

- **vite:** type check TSRX imports ([#11450](https://github.com/NativeScript/NativeScript/pull/11450))

### ❤️ Thank You

- Alec Larson @aleclarson

## 8.0.11 (2026-09-22)

### 🩹 Fixes

- **vite:** let a framework flavor exclude packages from the dev deps bundle seed ([#11442](https://github.com/NativeScript/NativeScript/pull/11442), [#11440](https://github.com/NativeScript/NativeScript/issues/11440))

### ❤️ Thank You

- Nathan Walker

## 8.0.10 (2026-09-16)

### 🩹 Fixes

- **vite:** declare @babel/traverse and @babel/types as dependencies ([ba45aefcd](https://github.com/NativeScript/NativeScript/commit/ba45aefcd))

### ❤️ Thank You

- Nathan Walker

## 8.0.9 (2026-09-14)

### 🩹 Fixes

- **vite:** alias vue through resolve.alias so the Vue flavor builds under rolldown ([#11431](https://github.com/NativeScript/NativeScript/pull/11431))
- **vite:** serve a symlinked nativescript-vue as library code in HMR ([#11430](https://github.com/NativeScript/NativeScript/pull/11430))

### ❤️ Thank You

- Igor Randjelovic

## 8.0.8 (2026-09-10)

### 🩹 Fixes

- **vite:** accept @angular/build 22 as an optional peer ([4df777fa5](https://github.com/NativeScript/NativeScript/commit/4df777fa5))

### ❤️ Thank You

- Nathan Walker

## 8.0.7 (2026-09-10)

### 🩹 Fixes

- **vite:** give HMR-navigated Vue pages the root app's registrations and fresh reloads ([29ef51474](https://github.com/NativeScript/NativeScript/commit/29ef51474))

### ❤️ Thank You

- Nathan Walker

## 8.0.6 (2026-09-10)

### 🩹 Fixes

- **vite:** await the client strategy before /ns/rt $navigateTo reports the navigator missing ([#11424](https://github.com/NativeScript/NativeScript/pull/11424), [#11422](https://github.com/NativeScript/NativeScript/issues/11422))
- **vite:** replace the browser preload helper before esbuild minifies it ([#11425](https://github.com/NativeScript/NativeScript/pull/11425), [#11423](https://github.com/NativeScript/NativeScript/issues/11423))
- **vite:** serve deps-bundle shims for barrels that re-export a bare package ([#11427](https://github.com/NativeScript/NativeScript/pull/11427))

### ❤️ Thank You

- Nathan Walker
- Steve McNiven-Scott

## 8.0.5 (2026-09-07)

### 🚀 Features

- **vite:** support plain javascript ([d0f3e7654](https://github.com/NativeScript/NativeScript/commit/d0f3e7654))

### ❤️ Thank You

- Nathan Walker

## 8.0.4 (2026-09-03)

### 🩹 Fixes

- **vite:** fold an exports-map plugin's root entry onto its bare package id ([#11411](https://github.com/NativeScript/NativeScript/pull/11411))

### ❤️ Thank You

- Nathan Walker

## 8.0.3 (2026-09-02)

### 🩹 Fixes

- **vite:** rebuild the cached core bundle when a patch-package core patch changes ([#11408](https://github.com/NativeScript/NativeScript/pull/11408))

### ❤️ Thank You

- Nathan Walker

## 8.0.2 (2026-09-01)

### 🚀 Features

- **vite:** framework registration API ([#11358](https://github.com/NativeScript/NativeScript/pull/11358))

### ❤️ Thank You

- Nathan Walker

## 8.0.1 (2026-08-31)

### 🩹 Fixes

- **vite:** settings-only pnpm-workspace.yaml is not a monorepo root marker ([#11375](https://github.com/NativeScript/NativeScript/pull/11375))

### ❤️ Thank You

- Nathan Walker

## 8.0.1-dev.0 (2026-08-31)

### 🩹 Fixes

- **vite:** settings-only pnpm-workspace.yaml is not a monorepo root marker ([25a16ea39](https://github.com/NativeScript/NativeScript/commit/25a16ea39))

### ❤️ Thank You

- Nathan Walker

# 8.0.0 (2026-08-27)

### 🚀 Features

- **vite:** align the dev boot with 9.1 runtime contract ([#11355](https://github.com/NativeScript/NativeScript/pull/11355))
- **vite:** allow auto port availability selection ([#11351](https://github.com/NativeScript/NativeScript/pull/11351))
- ⚠️  **vite:** add Vite 8 HMR engine with ns:runtime ([d601d0d11](https://github.com/NativeScript/NativeScript/commit/d601d0d11))
- vite improvements ([5360522b9](https://github.com/NativeScript/NativeScript/commit/5360522b9))
- NativeClass transformer now supports ts-patch and ts-loader ([#10952](https://github.com/NativeScript/NativeScript/pull/10952))
- @nativescript/vite ([#10948](https://github.com/NativeScript/NativeScript/pull/10948))

### 🩹 Fixes

- **vite:** hmr propagation improvements on css, modals, scripts ([86320ee62](https://github.com/NativeScript/NativeScript/commit/86320ee62))
- **vite:** lazy-load Vue SFC compiler ([#11354](https://github.com/NativeScript/NativeScript/pull/11354))
- **vite:** remove browser preload probe from native bundles ([#11311](https://github.com/NativeScript/NativeScript/pull/11311))
- **vite:** fix windows path separator for static copy targets ([#11048](https://github.com/NativeScript/NativeScript/pull/11048))
- **vite:** __dirname windows compat ([#11046](https://github.com/NativeScript/NativeScript/pull/11046))
- **vite:** init handling ([1c6c38d19](https://github.com/NativeScript/NativeScript/commit/1c6c38d19))

### ⚠️  Breaking Changes

- **vite:** add Vite 8 HMR engine with ns:runtime  ([d601d0d11](https://github.com/NativeScript/NativeScript/commit/d601d0d11))

### ❤️ Thank You

- Adrien Foulon @Tofandel
- farfromrefuge
- Nathan Walker
- Tanner Linsley

## 8.0.0-rc.1 (2026-08-26)

### 🩹 Fixes

- **vite:** hmr propagation improvements on css, modals, scripts ([86320ee62](https://github.com/NativeScript/NativeScript/commit/86320ee62))

### ❤️ Thank You

- Nathan Walker

## 8.0.0-rc.0 (2026-08-21)

### 🚀 Features

- **vite:** align the dev boot with 9.1 runtime contract ([#11355](https://github.com/NativeScript/NativeScript/pull/11355))
- **vite:** allow auto port availability selection ([#11351](https://github.com/NativeScript/NativeScript/pull/11351))
- ⚠️  **vite:** add Vite 8 HMR engine with ns:runtime ([d601d0d11](https://github.com/NativeScript/NativeScript/commit/d601d0d11))
- vite improvements ([5360522b9](https://github.com/NativeScript/NativeScript/commit/5360522b9))
- NativeClass transformer now supports ts-patch and ts-loader ([#10952](https://github.com/NativeScript/NativeScript/pull/10952))
- @nativescript/vite ([#10948](https://github.com/NativeScript/NativeScript/pull/10948))

### 🩹 Fixes

- **vite:** lazy-load Vue SFC compiler ([#11354](https://github.com/NativeScript/NativeScript/pull/11354))
- **vite:** remove browser preload probe from native bundles ([#11311](https://github.com/NativeScript/NativeScript/pull/11311))
- **vite:** fix windows path separator for static copy targets ([#11048](https://github.com/NativeScript/NativeScript/pull/11048))
- **vite:** __dirname windows compat ([#11046](https://github.com/NativeScript/NativeScript/pull/11046))
- **vite:** init handling ([1c6c38d19](https://github.com/NativeScript/NativeScript/commit/1c6c38d19))

### ⚠️  Breaking Changes

- **vite:** add Vite 8 HMR engine with ns:runtime  ([d601d0d11](https://github.com/NativeScript/NativeScript/commit/d601d0d11))

### ❤️ Thank You

- Adrien Foulon @Tofandel
- farfromrefuge
- Nathan Walker
- Tanner Linsley

## 2.0.3 (2026-04-12)

### Fixes

- Cross platform path resolutions (mac, windows)

## 2.0.1 (2026-04-12)

### 🚀 Features

- Vite HMR improvements with Vue

## 2.0.0 (2026-03-13)

### 🚀 Features

- Vite 7 with framework-agnostic support 

### ❤️ Thank You

- Adrien Foulon @Tofandel
- farfromrefuge
- Nathan Walker

## 1.0.0 (2025-11-18)

### 🚀 Features

- Initial release of Vite for NativeScript
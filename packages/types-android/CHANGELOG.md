## 9.2.1 (2026-12-21)

### 🚀 Features

- **types-android:** `ns:native/android/*` module typings, with the same globals kept over them ([#11779](https://github.com/NativeScript/NativeScript/pull/11779))
- **types-android:** androidx typings regenerated from the libraries the app template builds against ([#11779](https://github.com/NativeScript/NativeScript/pull/11779))

### ⚠️ Upgrade Notes

- androidx classes that are not public, or that the current library versions no longer contain, are no longer declared.
- `Array.create` is deprecated in favour of `newJavaArray` from `ns:interop/android`.

### ❤️ Thank You

- Eduardo Speroni @edusperoni

## 9.2.0 (2026-12-13)

### 🚀 Features

- **types-android:** declare the `LayoutBase` edge-to-edge inset APIs (`getEdgeInsets`, `getImeInsets`, `setInsetListener`, `OverflowEdgeIgnore`, `OverflowEdgeCutout`) ([#11434](https://github.com/NativeScript/NativeScript/pull/11434))

### ❤️ Thank You

- Osei Fortune @triniwiz

## 8.9.0 (2025-02-26)

### 🚀 Features

- **types-android:** API Level 35 ([#10659](https://github.com/NativeScript/NativeScript/pull/10659))
- **types-android:** API Level 34 ([#10400](https://github.com/NativeScript/NativeScript/pull/10400))
- **types-android:** API Level 33 ([#10113](https://github.com/NativeScript/NativeScript/pull/10113))
- **types-android:** API 31 ([b5b46273b](https://github.com/NativeScript/NativeScript/commit/b5b46273b))
- **types-android:** types for API Level 30 and cleanup ([#9219](https://github.com/NativeScript/NativeScript/pull/9219))

### ❤️ Thank You

- Dimitris - Rafail Katsampas @CatchABus
- Dimitris-Rafail Katsampas @CatchABus
- Dylan Llewellyn @herefishyfish
- farfromrefuge
- Igor Randjelovic
- Janos Hrubos @janoshrubos
- KUNAAL MANGAL @KunaalMangal
- Martin Guillon
- Morten Sjøgren
- Nathan Walker
- Osei Fortune @triniwiz
- Ruslan Lekhman @lekhmanrus
- triniwiz @triniwiz
- William Sedlacek @wSedlacek
## 9.2.2 (2027-01-01)

### 🚀 Features

- **types-ios:** drop the Matter framework typings ([#11859](https://github.com/NativeScript/NativeScript/pull/11859))

### ⚠️ Upgrade Notes

- Code that uses Matter types (`MTRDevice`, `MTRSetupPayload`, `ns:native/ios/Matter`, …) no longer type-checks. Nothing changes at runtime. Apps that need the types can generate them with `ns typings ios --format moduleGlobalCompat`; see [#11859](https://github.com/NativeScript/NativeScript/pull/11859) for the steps.
- `HMAccessorySetupRequest.matterPayload` is typed as `NSObject` unless the app adds the Matter module typings, in which case it is `MTRSetupPayload`.

### ❤️ Thank You

- Eduardo Speroni @edusperoni

## 9.2.1 (2026-12-21)

### 🚀 Features

- **types-ios:** `ns:native/ios/*` module typings, with the same globals kept over them ([#11779](https://github.com/NativeScript/NativeScript/pull/11779))
- **types-ios:** declare the global `interop` from the `ns:*` modules in `@nativescript/runtime-types` ([#11779](https://github.com/NativeScript/NativeScript/pull/11779))

### ⚠️ Upgrade Notes

- `NSObject.new()` and `alloc()` are typed by their receiver, so a `static new(): Foo` override in a subclass now fails with TS2417. Delete the override: `Foo.new()` already returns `Foo`.
- `interop.NSErrorWrapper` is no longer declared; the runtime does not have it.
- Types that used to read as `any` because their module was not referenced now resolve, which can surface errors in app code.

### ❤️ Thank You

- Eduardo Speroni @edusperoni

## 9.2.0 (2026-12-13)

### 🚀 Features

- **types-ios:** iOS 27.2 SDK typings ([#11727](https://github.com/NativeScript/NativeScript/pull/11727))

### ❤️ Thank You

- Nathan Walker

## 9.1.3 (2026-10-06)

### 🚀 Features

- **types-ios:** iOS 27 SDK typings ([#11508](https://github.com/NativeScript/NativeScript/pull/11508))

### ❤️ Thank You

- Nathan Walker

## 9.1.2 (2026-09-23)

### 🩹 Fixes

- **types-ios:** include the UIUtilities framework in the default typings ([#11445](https://github.com/NativeScript/NativeScript/pull/11445))

### ❤️ Thank You

- Nathan Walker

## 8.9.0 (2025-02-26)

### 🚀 Features

- **ios:** 18.2 types ([#10711](https://github.com/NativeScript/NativeScript/pull/10711))
- **types-ios:** 18.x sdk types ([#10629](https://github.com/NativeScript/NativeScript/pull/10629))
- **types:** iOS 18 beta 3 ([492eef087](https://github.com/NativeScript/NativeScript/commit/492eef087))
- **types-ios:** iOS 18 ([#10558](https://github.com/NativeScript/NativeScript/pull/10558))
- **types-ios:** iOS 17 SDK ([#10304](https://github.com/NativeScript/NativeScript/pull/10304))
- **types-ios:** iOS 16.4 types ([#10287](https://github.com/NativeScript/NativeScript/pull/10287))
- **ios:** types for latest 16.2 sdk ([#10253](https://github.com/NativeScript/NativeScript/pull/10253))
- **types-ios:** 16.1 ([#10114](https://github.com/NativeScript/NativeScript/pull/10114))
- **types-ios:** iOS 16 ([#9968](https://github.com/NativeScript/NativeScript/pull/9968))
- **types-ios:** iOS 15.4 ([#9806](https://github.com/NativeScript/NativeScript/pull/9806))
- **types-ios:** iOS 15.2 ([#9710](https://github.com/NativeScript/NativeScript/pull/9710))
- **types-ios:** iOS 15 ([23bd18ac2](https://github.com/NativeScript/NativeScript/commit/23bd18ac2))
- **ios:** types for latest ios 14.3 with Xcode 12.3 ([#9118](https://github.com/NativeScript/NativeScript/pull/9118))

### ❤️ Thank You

- asharghi @asharghi
- Dimitris - Rafail Katsampas @CatchABus
- Dimitris-Rafail Katsampas @CatchABus
- Eduardo Speroni @edusperoni
- Igor Randjelovic
- Janos Hrubos @janoshrubos
- Martin Guillon
- Morten Sjøgren
- Nathan Walker
- Osei Fortune @triniwiz
- Ruslan Lekhman @lekhmanrus
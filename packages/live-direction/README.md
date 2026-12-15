# react-native-live-direction

Switch the native layout direction (RTL/LTR) **at runtime, without restarting the app**.

`I18nManager.forceRTL()` only takes effect on the next app start: React Native bakes
the layout direction into the surface when it is created, and the JS constants are
cached at import. This package re-constrains the surface in place and keeps
`I18nManager` live, so Yoga, native stack headers, tab bars and modals all flip
immediately.

## Install

```sh
npx expo install react-native-live-direction
```

```json
// app.json
{
  "expo": {
    "plugins": ["react-native-live-direction"]
  }
}
```

```js
// metro.config.js — needed for live I18nManager + Modal
const { getDefaultConfig } = require('expo/metro-config');
const { withLiveDirection } = require('react-native-live-direction/metro');

module.exports = withLiveDirection(getDefaultConfig(__dirname));
```

Requires a development build (`npx expo run:android` / `run:ios`) — it contains native code.

## Expo Router

Use the Expo Router entry. It re-provides the navigation direction and forwards
it to the native tab bar:

```tsx
// app/_layout.tsx
import { LiveDirectionProvider } from 'react-native-live-direction/expo-router';

export default function RootLayout() {
  return (
    <LiveDirectionProvider>
      <Stack />
    </LiveDirectionProvider>
  );
}
```

```tsx
// app/(tabs)/_layout.tsx
import { LiveNativeTabs } from 'react-native-live-direction/expo-router';

export default function TabsLayout() {
  return (
    <LiveNativeTabs>
      {/* NativeTabs.Trigger ... */}
    </LiveNativeTabs>
  );
}
```

Requires `expo-router >= 57.0.28` (the version that exports `LocaleProvider`).
Older versions fall back to the deep `LocaleDirContext` export automatically.

## Use

```tsx
import { I18nManager } from 'react-native';
import { setDirection } from 'react-native-live-direction';

setDirection('rtl');          // flips the app now
I18nManager.isRTL;            // true, immediately
```

```tsx
// React Navigation follows automatically
<NavigationContainer direction={I18nManager.isRTL ? 'rtl' : 'ltr'}>
```

If you cannot change `metro.config.js`, `import 'react-native-live-direction/auto'`
patches `I18nManager` at runtime instead. It cannot fix modules that cached a value
at import time (React Native's `Modal` is the notable one).

## What is covered

| | |
|---|---|
| Yoga layout (`row`, `start`/`end`, `marginStart`, spacing) | yes |
| React Navigation headers, tab bar order, gestures | yes, via `NavigationContainer direction` |
| `I18nManager.isRTL` / `getConstants()` read at any time | yes (Metro wrapper) |
| React Native `Modal` container side | yes (Metro wrapper) |
| Native headers (react-native-screens) | yes, they read the navigator direction prop |
| Soft keyboard, system dialogs, Android push animation | **no** — these follow the OS locale |

## How it works

- **Android** writes `I18nUtil`, then requests a layout on every `ReactRootView`.
  `ReactSurfaceView.onMeasure()` re-reads the preference and re-constrains the root
  Yoga node with the new direction.
- **iOS** writes `RCTI18nUtil`, then re-invokes the surface's private
  `-updateLayoutContext` (guarded with `responds(to:)`) so
  `layoutConstraints.layoutDirection` is rebuilt.
- **Metro wrapper** redirects React Native's `I18nManager` and `Modal` modules to
  live implementations, after normal resolution, so it is independent of
  specifiers, export conditions and platform extensions.

## Compatibility

| package | react-native | expo |
|---|---|---|
| 0.2.x | 0.80 – 0.89 | SDK 52 – 59 |
| 0.1.x | 0.80 – 0.88 | SDK 52+ |

`0.2.2` binds the original `I18nManager.getConstants` in `react-native-live-direction/auto` (preventing recursion on repeated calls) and defines non-configurable `isRTL` / `doLeftAndRightSwapInRTL` getters in the `I18nManager` shim so `react-native-worklets` dev freezing keeps direction reads live.

The Metro wrapper resolves React Native's internal module paths at config time and
throws a clear error if they are missing, so an unsupported version fails loudly
instead of silently doing nothing. On [`expo-svelte`](https://github.com/AlfayezDev/svelte-native), `react-native-live-direction` is included and wired automatically through `direction`, `getDirection()`, `setDirection()`, and `addDirectionListener()`.

MIT.

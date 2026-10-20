/**
 * Expo Router integration.
 *
 * Expo Router renders its own NavigationContainer, so its `direction` is pinned
 * to the value of I18nManager at mount. `LocaleProvider` re-provides that context
 * for the navigators, and `NativeTabs` needs the direction forwarded explicitly
 * (react-native-screens falls back to the native app direction on iOS).
 *
 * This entry uses only public Expo Router APIs. No internals are patched.
 */

const React = require('react');

const { useLiveDirection } = require('./useLiveDirection');

let cachedLocaleProvider;

function getLocaleProvider() {
  if (cachedLocaleProvider) {
    return cachedLocaleProvider;
  }

  const expoRouter = require('expo-router');

  if (typeof expoRouter.LocaleProvider === 'function') {
    cachedLocaleProvider = expoRouter.LocaleProvider;
    return cachedLocaleProvider;
  }

  // expo-router < 57.0.28: the public provider does not exist yet.
  // LocaleDirContext is the same context, exported from the deep build path.
  const { LocaleDirContext } = require('expo-router/build/react-navigation/native/index.js');
  cachedLocaleProvider = function FallbackLocaleProvider({ direction, children }) {
    return React.createElement(LocaleDirContext.Provider, { value: direction }, children);
  };
  return cachedLocaleProvider;
}

/**
 * Re-provides the navigation direction from I18nManager.
 *
 *   <LiveDirectionProvider>
 *     <Stack />
 *   </LiveDirectionProvider>
 */
function LiveDirectionProvider({ children }) {
  const direction = useLiveDirection();
  const LocaleProvider = getLocaleProvider();
  return React.createElement(LocaleProvider, { direction }, children);
}

let cachedNativeTabs;

function getNativeTabs() {
  if (cachedNativeTabs) {
    return cachedNativeTabs;
  }

  try {
    cachedNativeTabs = require('expo-router/native-tabs').NativeTabs;
  } catch {
    // SDK 54-57.
    cachedNativeTabs = require('expo-router/unstable-native-tabs').NativeTabs;
  }

  return cachedNativeTabs;
}

/**
 * Drop-in for expo-router's NativeTabs that forwards the live layout direction
 * to react-native-screens' native tab host. On iOS the host otherwise falls back
 * to the native app direction, which does not change without a relaunch.
 */
function LiveNativeTabs({ unstable_nativeProps, ...props }) {
  const direction = useLiveDirection();
  const NativeTabs = getNativeTabs();

  return React.createElement(NativeTabs, {
    ...props,
    unstable_nativeProps: { ...unstable_nativeProps, direction },
  });
}

module.exports = {
  useLiveDirection,
  LiveDirectionProvider,
  LiveNativeTabs,
};

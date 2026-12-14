/**
 * Live replacement for react-native/Libraries/ReactNative/I18nManager.
 *
 * The stock module caches its constants once at import:
 *   const i18nConstants = getI18nManagerConstants();
 * so `forceRTL()` never updates `isRTL` until the JS bundle is reloaded.
 *
 * This shim keeps the constants mutable, exposes them through getters, and
 * notifies subscribers when the direction changes. `setDirection()` also calls
 * the native module (via globalThis.__RTL_SET_DIRECTION__) so the React surface
 * is re-constrained and Yoga re-runs.
 */

let nativeModule;
let i18nConstants;

function getNativeI18nManager() {
  if (nativeModule !== undefined) {
    return nativeModule;
  }

  const { TurboModuleRegistry } = require('react-native');
  nativeModule = TurboModuleRegistry.get('I18nManager') ?? null;
  return nativeModule;
}

function readConstants() {
  const native = getNativeI18nManager();

  if (!native) {
    return { isRTL: false, doLeftAndRightSwapInRTL: true };
  }

  const { isRTL, doLeftAndRightSwapInRTL, localeIdentifier } = native.getConstants();
  return { isRTL, doLeftAndRightSwapInRTL, localeIdentifier };
}

function constants() {
  if (i18nConstants === undefined) {
    i18nConstants = readConstants();
  }
  return i18nConstants;
}

const listeners = new Set();

function refresh() {
  i18nConstants = readConstants();
  listeners.forEach((listener) => listener());
}

const I18nManager = {
  getConstants: () => constants(),

  allowRTL: (shouldAllow) => {
    getNativeI18nManager()?.allowRTL(shouldAllow);
    refresh();
  },

  forceRTL: (shouldForce) => {
    getNativeI18nManager()?.forceRTL(shouldForce);
    refresh();
  },

  swapLeftAndRightInRTL: (flipStyles) => {
    getNativeI18nManager()?.swapLeftAndRightInRTL(flipStyles);
    refresh();
  },

  setDirection: (direction) => {
    const rtl = direction === 'rtl';
    const native = getNativeI18nManager();

    native?.allowRTL(rtl);
    native?.forceRTL(rtl);

    const hook = globalThis.__RTL_SET_DIRECTION__;
    if (typeof hook === 'function') {
      hook(direction);
    }

    refresh();
  },

  __refresh: refresh,

  subscribe: (listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  get isRTL() {
    return constants().isRTL;
  },

  get doLeftAndRightSwapInRTL() {
    return constants().doLeftAndRightSwapInRTL;
  },
};

// Worklets freeze configurable props of captured objects in dev; keep these live.
['isRTL', 'doLeftAndRightSwapInRTL'].forEach((key) => {
  Object.defineProperty(I18nManager, key, {
    enumerable: true,
    configurable: false,
    get: () => constants()[key],
  });
});

module.exports = I18nManager;
Object.defineProperty(module.exports, 'default', { value: I18nManager });

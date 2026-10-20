const { requireNativeModule } = require('expo');

const NativeModule = requireNativeModule('LiveDirection');
const { useLiveDirection } = require('./useLiveDirection');

function refreshI18nManager() {
  try {
    const { I18nManager } = require('react-native');
    if (typeof I18nManager.__refresh === 'function') {
      I18nManager.__refresh();
    }
  } catch {
    // React Native not loaded yet; nothing to refresh.
  }
}

/**
 * Applies a layout direction to the native React surface. Yoga re-runs, native
 * headers and controls follow, and `I18nManager` reports the new value. No reload.
 */
function setDirection(direction) {
  if (direction !== 'rtl' && direction !== 'ltr') {
    throw new Error(`[react-native-live-direction] invalid direction: ${direction}`);
  }
  NativeModule.setDirection(direction);
  refreshI18nManager();
}

function getDirection() {
  return NativeModule.getDirection();
}

function addDirectionListener(listener) {
  return NativeModule.addListener('directionChanged', listener);
}

// Lets a shimmed I18nManager.setDirection() drive the native surface as well.
globalThis.__RTL_SET_DIRECTION__ = (direction) => {
  NativeModule.setDirection(direction);
};

module.exports = {
  setDirection,
  getDirection,
  addDirectionListener,
  useLiveDirection,
};

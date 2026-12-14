/**
 * Runtime-only entry: monkey-patches React Native's I18nManager without touching
 * Metro configuration.
 *
 * Use it when you want the live `isRTL` / `getConstants()` / `subscribe()` API but
 * cannot change metro.config.js. It cannot fix modules that captured a value at
 * import time (React Native's own `Modal` is the notable one) — use the Metro
 * wrapper for full coverage.
 */

const { setDirection, getDirection, addDirectionListener } = require('./index');
const I18nManager = require('react-native').I18nManager;

let currentDirection = getDirection();

const listeners = new Set();

function apply(direction) {
  currentDirection = direction;
  listeners.forEach((listener) => listener());
}

if (typeof I18nManager.subscribe !== 'function') {
  Object.defineProperty(I18nManager, 'isRTL', {
    configurable: true,
    get: () => currentDirection === 'rtl',
  });

  const getConstants = I18nManager.getConstants.bind(I18nManager);
  I18nManager.getConstants = () => ({
    ...getConstants(),
    isRTL: currentDirection === 'rtl',
  });

  I18nManager.subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  I18nManager.setDirection = (direction) => {
    setDirection(direction);
    apply(direction);
  };
}

addDirectionListener(({ direction }) => apply(direction));

module.exports = { setDirection, getDirection, addDirectionListener, subscribe: I18nManager.subscribe };

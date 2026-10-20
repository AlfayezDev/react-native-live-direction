const { useSyncExternalStore } = require('react');
const { I18nManager } = require('react-native');

function subscribe(listener) {
  if (typeof I18nManager.subscribe === 'function') {
    return I18nManager.subscribe(listener);
  }
  return () => {};
}

function getSnapshot() {
  return I18nManager.isRTL ? 'rtl' : 'ltr';
}

function getServerSnapshot() {
  return 'ltr';
}

function useLiveDirection() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

module.exports = { useLiveDirection };

import { useSyncExternalStore } from 'react';
import { I18nManager } from 'react-native';

type LiveI18nManager = typeof I18nManager & {
  subscribe?: (listener: () => void) => () => void;
};

const manager = I18nManager as LiveI18nManager;

function subscribe(listener: () => void) {
  return manager.subscribe?.(listener) ?? (() => {});
}

function getSnapshot(): 'rtl' | 'ltr' {
  return I18nManager.isRTL ? 'rtl' : 'ltr';
}

export function useDirection(): 'rtl' | 'ltr' {
  return useSyncExternalStore<'rtl' | 'ltr'>(subscribe, getSnapshot, () => 'ltr');
}

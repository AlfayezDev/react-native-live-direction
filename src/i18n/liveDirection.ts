import { I18nManager } from 'react-native';

import { setDirection } from 'react-native-live-direction';
import { directionFor, getSavedLanguage, type Direction } from './index';

type LiveI18nManager = typeof I18nManager & {
  setDirection?: (direction: Direction) => void;
  subscribe?: (listener: () => void) => () => void;
  __refresh?: () => void;
};

export const liveI18nManager = I18nManager as LiveI18nManager;

export function applyDirection(direction: Direction) {
  setDirection(direction);
  liveI18nManager.__refresh?.();
}

// Lets I18nManager.setDirection() drive the native surface re-layout too.
(globalThis as {__RTL_SET_DIRECTION__?: (direction: Direction) => void}).__RTL_SET_DIRECTION__ =
  (direction: Direction) => {
    setDirection(direction);
  };

// Reconcile a persisted preference that no longer matches the saved language,
// e.g. after forceRTL was written by an older build.
const savedDirection = directionFor(getSavedLanguage());
if (I18nManager.isRTL !== (savedDirection === 'rtl')) {
  applyDirection(savedDirection);
}

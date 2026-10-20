import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

import {
  directionFor,
  getSavedLanguage,
  saveLanguage,
  translate,
  type Direction,
  type Language,
  type TranslationKey,
} from './index';
import { applyDirection } from './liveDirection';

type I18nValue = {
  language: Language;
  direction: Direction;
  isRTL: boolean;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getSavedLanguage);

  const setLanguage = useCallback((next: Language) => {
    saveLanguage(next);
    applyDirection(directionFor(next));
    setLanguageState(next);
  }, []);

  const value = useMemo<I18nValue>(
    () => ({
      language,
      direction: directionFor(language),
      isRTL: language === 'ar',
      setLanguage,
      t: (key, params) => translate(language, key, params),
    }),
    [language, setLanguage]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return value;
}

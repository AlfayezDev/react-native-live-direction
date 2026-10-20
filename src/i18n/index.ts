import Storage from 'expo-sqlite/kv-store';

import { translations, type Language, type TranslationKey } from './translations';

const KEY = 'app.language';

export type Direction = 'rtl' | 'ltr';

export function getSavedLanguage(): Language {
  return Storage.getItemSync(KEY) === 'ar' ? 'ar' : 'en';
}

export function saveLanguage(language: Language) {
  Storage.setItemSync(KEY, language);
}

export function directionFor(language: Language): Direction {
  return language === 'ar' ? 'rtl' : 'ltr';
}

export function translate(
  language: Language,
  key: TranslationKey,
  params?: Record<string, string | number>
) {
  const template = translations[language][key] ?? translations.en[key];
  return params
    ? Object.entries(params).reduce(
        (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
        template
      )
    : template;
}

export type { Language, TranslationKey };

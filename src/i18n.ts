
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import en from './translations/en.json';
import es from './translations/es.json';

// Debug configuration
const debug = process.env.NODE_ENV === 'development';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      es: { translation: es }
    },
    fallbackLng: 'es',
    defaultNS: 'translation',
    ns: ['translation'],
    debug: debug,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['querystring', 'cookie', 'localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage', 'cookie'],
    },
    react: {
      useSuspense: false,
    },
    saveMissing: debug,
    saveMissingTo: 'all',
    missingKeyHandler: (lngs: readonly string[], ns: string, key: string, _fallbackValue: string) => {
      if (debug) {
        console.warn(`Missing translation [${lngs.join(', ')}][${ns}]: ${key}`);
      }
    }
  });

// Log the current language when it changes
i18n.on('languageChanged', (lng) => {
  if (debug) {
    console.log(`Language changed to: ${lng}`);
  }
});

export default i18n;

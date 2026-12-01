import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { TRANSLATIONS_FR } from './fr/common';
import { TRANSLATIONS_EN } from './en/common';

// i18n.init({ lng: 'en' });
i18n.init({ lng: 'fr' });

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: TRANSLATIONS_EN
    },
    fr: {
      translation: TRANSLATIONS_FR
    }
  },
  // fallbackLng: 'en'
  fallbackLng: 'fr'
});

export function isRTL() {
  const language = i18n.language;

  if (language === 'ar' || language === 'fa' || language === 'he') {
    return true;
  } else {
    return false;
  }
}

export default i18n;

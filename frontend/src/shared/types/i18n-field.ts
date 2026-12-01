export type I18nString = {
  fr: string;
  en: string;
  ar: string;
}

export type LangCode = 'fr' | 'en' | 'ar';

export const LANGUAGES = [
  { code: 'fr', label: 'FR', fullLabel: 'Français', dir: 'ltr' },
  { code: 'en', label: 'EN', fullLabel: 'English', dir: 'ltr' },
  { code: 'ar', label: 'AR', fullLabel: 'العربية', dir: 'rtl' },
] as const;


export const emptyI18nString = (): I18nString => ({ fr: '', en: '', ar: '' });

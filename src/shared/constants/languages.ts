
export type LanguageCode = 'fr' | 'en';

const LANGUAGES = [
  { code: 'fr' as const, labelKey: 'languages.fr' as const, flag: '🇫🇷' },
  { code: 'en' as const, labelKey: 'languages.en' as const, flag: '🇬🇧' },
] as const;

export default LANGUAGES;
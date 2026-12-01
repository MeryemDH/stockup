/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Types
import { LanguageCodeEnum } from '@shared/enums/language-code';
import { localizedText } from '@shared/types/translation';

/**
 * Translates text to the specified language with fallback to French, then original text
 * @param text - The localized text object containing translations
 * @param language - Target language code (expected: 'fr' | 'en')
 * @returns Translated text or fallback value
 */
export const getLocalizedText = ({
  text,
  language
}: {
  text: localizedText;
  language: string;
}): string => {
  // Normalize language → only "fr" or "en"
  const normalizedLang = language.toLowerCase().startsWith('fr') ? 'fr' : 'en';

  if (Array.isArray(text?.translations) && text?.translations?.length > 0) {
    // Find translation for requested language
    const requestedTranslation = text.translations.find(
      (item) => item?.language?.code === normalizedLang.toUpperCase()
    );

    if (requestedTranslation?.text) {
      return requestedTranslation.text;
    }

    // Fallback to French if normalized language is not French
    if (normalizedLang !== 'fr') {
      const frenchTranslation = text.translations.find(
        (item) => item?.language?.code === LanguageCodeEnum.FR
      );

      if (frenchTranslation?.text) {
        return frenchTranslation.text;
      }
    }
  }

  // Final fallback: return original text
  return text?.originalText && text?.originalText?.trim().length > 0
    ? text?.originalText
    : '';
};

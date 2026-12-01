/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { localizedText } from '@shared/types/translation';

/* -------------------------------------------------------------------------- */
/*                         Convert to multi lang Helper                       */
/* -------------------------------------------------------------------------- */

/**
 * Converts a localizedText object to a multi language object
 * with properties 'fr', 'en', 'ar'.
 * If the localizedText object is null, an empty multi language object is returned.
 * If the localizedText object has originalLanguage property, its code is used to set the corresponding property in the result.
 * If the localizedText object has translations property, the translations are iterated over and the code is used to set the corresponding property in the result.
 * If the property already exists, its value is overwritten.
 * @returns { fr: string, en: string, ar: string }
 */
export const toMultiLang = (text?: localizedText | null) => {
  const result = { fr: '', en: '', ar: '' };
  if (!text) return result;

  const originalCode = text.originalLanguage?.code?.toLowerCase();
  if (originalCode === 'fr' || originalCode === 'en' || originalCode === 'ar') {
    result[originalCode] = text.originalText ?? '';
  }

  for (const translation of text.translations ?? []) {
    const code = translation.language?.code?.toLowerCase();
    if ((code === 'fr' || code === 'en' || code === 'ar') && translation.text) {
      result[code] = translation.text;
    }
  }

  return result;
};

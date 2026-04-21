/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Types
import { localizedText } from '@shared/types/translation';

// Hooks
import { useMemo } from 'react';

// Translation
import { useTranslation } from 'react-i18next';

type TranslatedTextProps = {
  text: localizedText;
};

const TranslatedText = ({ text }: TranslatedTextProps) => {
  const { i18n } = useTranslation();

  const displayText = useMemo(() => {
    if (Array.isArray(text?.translations) && text?.translations?.length > 0) {
      // First, try to find translation for current language
      const matchingTranslation = text?.translations.find(
        (item) => item?.language?.code === i18n.language.toUpperCase()
      );

      if (matchingTranslation?.text) {
        return matchingTranslation.text;
      }

      // If no matching translation found, fallback to French (FR)
      const frenchTranslation = text?.translations.find(
        (item) => item.language.code === 'FR'
      );

      if (frenchTranslation?.text) {
        return frenchTranslation.text;
      }
    }

    return text?.originalText;
  }, [i18n.language, text]);

  return <>{displayText}</>;
};

export default TranslatedText;

/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '@shared/store';

/* -------------------------------------------------------------------------- */
/*                                 custom hook                                */
/* -------------------------------------------------------------------------- */

/**
 * useI18nSync
 *
 * Synchronizes the language of the react-i18next hook with the language stored in the store.
 *
 * This hook is useful when you want to make sure that the language of the react-i18next hook
 * is up to date with the language stored in the store.
 *
 * @returns {void} Nothing is returned by this hook.
 * @example
 * import useI18nSync from '@shared/hooks/use-i18n-sync';
 *
 * useI18nSync();
 */

export function useI18nSync() {
  const { i18n } = useTranslation();
  const language = useStore((s) => s.language);

  useEffect(() => {
    if (i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, [language, i18n]);
}

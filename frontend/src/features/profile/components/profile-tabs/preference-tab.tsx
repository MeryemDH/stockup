/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { ThemeToggle } from '@shared/components/ui/theme-toggle';
import { useStore } from '@shared/store';
import { Button } from '@shared/components/ui/button';

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */

const LANGUAGES = [
  { code: 'fr', labelKey: 'languages.fr', flag: '🇫🇷' },
  { code: 'en', labelKey: 'languages.en', flag: '🇬🇧' }
] as const;

type LangCode = (typeof LANGUAGES)[number]['code'];

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function PreferencesTab() {
  const { i18n } = useTranslation();
  const { language, setLanguage } = useStore();

  /* ******************************** CALLBACKS ******************************* */
  const handleLanguageChange = (lang: LangCode) => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
  };

  /* ******************************** RENDERING ******************************* */
  return (
    <div className="space-y-6">
      <section>
        <h3 className="font-bold text-sm mb-3 text-(--foreground)">
          {i18n.t('theme.toggle')}
        </h3>
        <ThemeToggle variant="cards" />
      </section>

      <section>
        <h3 className="font-bold text-sm mb-3 text-(--foreground)">{i18n.t('profile.language')}</h3>
        <div className="grid grid-cols-2 gap-3">
          {LANGUAGES.map(({ code, labelKey, flag }) => (
            <Button
              key={code}
              type="button"
              onClick={() => handleLanguageChange(code)}
              className={`flex items-center gap-2 p-4 rounded-lg border-2 transition-all h-10 ${
                language === code
                  ? 'border border-(--badge-active-border) bg-(--badge-active-bg) text-(--primary)'
                  : 'border border-(--border) bg-(--accent) text-(--foreground) hover:border-(--primary)/20'
              }`}
            >
              <span className="text-lg">{flag}</span>
              <span className="text-sm font-semibold ">
                {i18n.t(labelKey)}
              </span>
            </Button>
          ))}
        </div>
      </section>
    </div>
  );
}

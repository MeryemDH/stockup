/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Check } from 'lucide-react';
import { useStore } from '@shared/store';
import { Button } from './button';
import LANGUAGES, { type LanguageCode } from '@shared/constants/languages';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */

type LanguageDropdownProps = {
  compact?: boolean;
};

export function LanguageDropdown({ compact }: LanguageDropdownProps) {
  const { i18n } = useTranslation();
  const { language, setLanguage } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

/******************************** HOOKS ******************************* */
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setIsOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

/******************************** CALLBACKS ******************************* */
  const handleLanguageSelect = (code: LanguageCode) => () => {
    setLanguage(code);
    i18n.changeLanguage(code);
    setIsOpen(false);
  };

/* ******************************** RENDERING ******************************* */

  return (
    <div ref={ref} className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-xl border border-border font-semibold text-(--foreground) hover:bg-(--muted-foreground)/20 transition-colors"
      >
        <span className="uppercase">{current.code}</span>
        {!compact && <ChevronDown  color='gray'/>}
      </Button>

      {isOpen && (
        <div
          className="absolute right-0 top-full mt-1 z-50 min-w-[140px] rounded-[10px] border border-border p-1"
          style={{ 
            backgroundColor: 'var(--card)',
            boxShadow: 'var(--shadow-md)', 
            fontFamily: 'var(--font)'
          }}
        >
          {LANGUAGES.map((lang) => (
            <Button
              key={lang.code}
              onClick={handleLanguageSelect(lang.code)}
              className="flex w-full items-center gap-2.5 rounded-[7px] px-3 py-2 text-[13px]"
              style={{
                fontWeight: lang.code === language ? 600 : 500,
                backgroundColor:
                  lang.code === language
                    ? 'rgba(240,140,0,0.15)'
                    : 'transparent',
                color: lang.code === language ? '#F08C00' : 'var(--foreground)'
              }}
            >
              <span className="text-base ">{lang.flag}</span>
              <span className="flex-1 text-left ">{i18n.t(lang.labelKey)}</span>
              {lang.code === language && (
                <Check className="h-3.5 w-3.5 text-[#F08C00]" />
              )}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

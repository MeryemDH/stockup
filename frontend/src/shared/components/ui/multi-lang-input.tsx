/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from './input';
import { I18nString, LangCode, LANGUAGES } from '@shared/types/i18n-field';
import { Button } from './button';
import { Label } from './label';
import { cn } from '@lib/utils';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type MultiLangInputProps = {
  label: string;
  value: I18nString;
  onChange: (val: I18nString) => void;
  placeholder?: Partial<Record<LangCode, string>>;
  required?: boolean;
  error?: string | Partial<Record<LangCode, string | undefined>>;
  readOnly?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function MultiLangInput({
  label,
  value,
  onChange,
  placeholder,
  required,
  error,
  readOnly
}: MultiLangInputProps) {
  const { i18n } = useTranslation();
  const [activeLang, setActiveLang] = useState<LangCode>('fr');
  const filledCount = Object.values(value).filter((v) => v.trim()).length;

const activeError =
    typeof error === 'string' ? error : (error?.[activeLang] ?? undefined);
  const hasError = !!activeError;
/*******************************RENDERING*********************************** */
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-between">
          <Label required={required} error={hasError} className="text-sm">
            {label}
          </Label>
        </div>
      </div>

      <div className="flex items-center gap-1.5 mb-1.5 ">
        {LANGUAGES.map((lang) => {
          const code = lang.code as LangCode;
          const isFilled = value[code].trim().length > 0;
          const isActive = activeLang === code;
          const langError = typeof error === 'string' ? error : error?.[code];
          const langHasError = !!langError;

          const borderColor = isActive
            ? langHasError
              ? 'var(--destructive)'
              : 'var(--primary)'
            : langHasError
              ? 'var(--destructive)'
              : 'var(--border)';

          const background = isActive
            ? langHasError
              ? 'var(--destructive-subtle)'
              : 'var(--badge-active-bg)'
            : langHasError
              ? 'var(--destructive-subtle)'
              : 'var(--accent)';

          const color = isActive
            ? langHasError
              ? 'var(--destructive)'
              : 'var(--primary)'
            : langHasError
              ? 'var(--destructive)'
              : 'var(--muted-foreground)';

          return (
            <Button
              key={lang.code}
              type="button"
              onClick={() => setActiveLang(code)}
              className="h-7 flex items-center gap-1.5 rounded-full border px-3 text-[11px] font-medium leading-none transition-all"
              style={{
                borderColor,
                background,
                color,
                fontWeight: isActive ? 700 : 500
              }}
            >
              {lang.label}
              {isFilled && (
                <span className="h-1.5 w-1.5 rounded-full bg-(--success)" />
              )}
            </Button>
          );
        })}
      </div>

      <Input
        value={value[activeLang]}
        onChange={(e) => onChange({ ...value, [activeLang]: e.target.value })}
        dir={LANGUAGES.find((l) => l.code === activeLang)?.dir}
        placeholder={placeholder?.[activeLang] ?? ''}
        readOnly={readOnly}
        aria-invalid={hasError}
        className={cn(
          'h-10 text-sm border-(--border) border rounded-xl bg-(--background) placeholder:text-(--muted-foreground)',
          hasError &&
            'border-(--destructive) placeholder:text-(--destructive) focus-visible:border-(--destructive)'
        )}
        style={{
          textAlign: activeLang === 'ar' ? 'right' : 'left',
          fontFamily:
            activeLang === 'ar'
              ? "'Noto Sans Arabic', var(--font)"
              : 'var(--font)'
        }}
      />

      <div className="flex items-center gap-2">
        {LANGUAGES.map((lang) => (
          <span
            key={lang.code}
            className="h-1.5 w-1.5 rounded-full"
            style={{
              background: value[lang.code as LangCode].trim()
                ? 'var(--primary)'
                : 'var(--muted)'
            }}
          />
        ))}
        <span className="text-[11px] text-(--muted-foreground)">
          {filledCount} / 3{' '}
          {i18n.t('languages.fillCount', { n: filledCount }).includes('/')
            ? ''
            : i18n.t('languages.fillCount', { n: filledCount })}
        </span>
      </div>

      {activeError && (
        <p className="text-xs text-(--destructive)">{activeError}</p>
      )}
    </div>
  );
}

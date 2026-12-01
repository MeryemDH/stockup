/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';
import { RichTextEditor } from './rich-text';
import { I18nString, LangCode, LANGUAGES } from '@shared/types/i18n-field';
import { Label } from './label';
import { stripHtml } from '@shared/helpers/strip-html-helper';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type MultiLangRichEditorProps = {
  label: string;
  value: I18nString;
  onChange: (val: I18nString) => void;
  placeholder?: Partial<Record<LangCode, string>>;
  required?: boolean;
  error?: string | Partial<Record<LangCode, string | undefined>>;
  maxLength?: number;
  readOnly?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function MultiLangRichEditor({
  label,
  value,
  onChange,
  placeholder,
  required,
  error,
  maxLength,
  readOnly
}: MultiLangRichEditorProps) {
  const [activeLang, setActiveLang] = useState<LangCode>('fr');
  const activeDir = LANGUAGES.find((l) => l.code === activeLang)?.dir ?? 'ltr';

  const activeError =
    typeof error === 'string' ? error : (error?.[activeLang] ?? undefined);
  const hasError = !!activeError;

  const hasRichContent = (html: string) =>
    stripHtml(html ?? '', Number.MAX_SAFE_INTEGER).trim().length > 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-between">
          <Label required={required} error={hasError} className='text-sm'>
            {label}
          </Label>
        </div>
      </div>

      <div className="flex items-center gap-1.5 mb-1.5">
        {LANGUAGES.map((lang) => {
          const code = lang.code as LangCode;
          const isFilled = hasRichContent(value[code] ?? '');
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
            <button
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
            </button>
          );
        })}
      </div>

      <RichTextEditor
        value={value[activeLang]}
        onChange={(html) => onChange({ ...value, [activeLang]: html })}
        placeholder={placeholder?.[activeLang]}
        dir={activeDir}
        maxLength={maxLength}
        error={activeError}
        readOnly={readOnly}
      />

      <div className="flex items-center gap-2">
        {LANGUAGES.map((lang) => (
          <span
            key={lang.code}
            className="h-1.5 w-1.5 rounded-full text-(--muted)"
            style={{
              background: hasRichContent(value[lang.code as LangCode] ?? '')
                ? 'var(--primary)'
                : 'var(--muted)'
            }}
          />
        ))}
        <span className="text-[11px]">
          {Object.values(value).filter((v) => hasRichContent(v ?? '')).length} / 3
        </span>
      </div>

      {activeError && (
        <p className="text-xs text-(--destructive)">{activeError}</p>
      )}
    </div>
  );
}

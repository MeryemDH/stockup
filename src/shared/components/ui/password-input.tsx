import { useState } from 'react';
import { Eye, EyeOff, ClipboardCopy, RefreshCw } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { generatePassword } from '@shared/helpers/generate-password.helper';
import { useAppToast } from '@shared/hooks/use-app-toast';
import { Input } from './input';
import { Button } from './button';

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
  onConfirmSync?: (value: string) => void;
  placeholder?: string;
  error?: string;
  showGenerate?: boolean;
  disabled?: boolean;
  autoComplete?: string;
}

export function PasswordInput({
  value,
  onChange,
  onConfirmSync,
  placeholder,
  error,
  showGenerate = false,
  disabled,
  autoComplete
}: PasswordInputProps) {
  const [show, setShow] = useState(false);
  const { i18n } = useTranslation();
  const toast = useAppToast();

  const handleGenerate = () => {
    const pwd = generatePassword();
    onChange(pwd);
    onConfirmSync?.(pwd);
    setShow(true);
    toast.success(i18n.t('password.generated'), i18n.t('password.generatedDesc'));
  };

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    toast.success(i18n.t('password.copied'), i18n.t('password.copiedDesc'));
  };

  return (
    <div>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Input
            type={show ? 'text' : 'password'}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder ?? i18n.t('password.placeholder')}
            disabled={disabled}
            autoComplete={autoComplete}
            className="w-full h-10 rounded-(--radius) border border-(--input) bg-(--background) px-3.5 py-2.5 text-sm text-(--foreground) placeholder:text-(--muted-foreground) focus-visible:outline-none focus-visible:border-(--primary)"
            style={{
              fontFamily: 'var(--font)',
              paddingRight: value ? '68px' : '36px'
            }}
          />
          <Button
            type="button"
            onClick={() => setShow((p) => !p)}
            className="absolute top-1/2 -translate-y-1/2 bg-transparent border-none text-(--muted-foreground) hover:text-(--foreground) cursor-pointer p-1 flex items-center transition-colors z-10"
            style={{ right: value ? '36px' : '10px' }}
          >
            {show ? (
              <EyeOff className="h-4 w-4" />
            ) : (
              <Eye className="h-4 w-4" />
            )}
          </Button>
          {value && (
            <button
              type="button"
              onClick={handleCopy}
              disabled={disabled}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-transparent border-none text-(--muted-foreground) hover:text-(--primary) cursor-pointer p-1 flex items-center transition-colors disabled:cursor-not-allowed disabled:opacity-50 z-10"
              aria-label={i18n.t('password.copy')}
              title={i18n.t('password.copy')}
            >
              <ClipboardCopy className="h-4 w-4" />
            </button>
          )}
        </div>
        {showGenerate && (
          <button
            type="button"
            onClick={handleGenerate}
            className="shrink-0 flex items-center gap-1.5 whitespace-nowrap rounded-(--radius) border border-(--border) bg-(--accent) px-3.5 h-10.5 text-xs font-semibold text-(--accent-foreground) hover:border-(--primary) hover:text-(--primary) cursor-pointer transition-all disabled:cursor-not-allowed disabled:opacity-50"
            style={{ fontFamily: 'var(--font)' }}
            disabled={disabled}
          >
            <RefreshCw className="h-3.5 w-3.5" /> {i18n.t('password.generate')}
          </button>
        )}
      </div>
      {error && (
        <p
          className="text-xs text-(--destructive) mt-1"
          style={{ fontFamily: 'var(--font)' }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

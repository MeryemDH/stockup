/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useEffect, useCallback } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from './button';
import { cn } from '@lib/utils';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type FormDrawerProps ={
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  width?: 'md' | 'lg' | 'xl';
  isSubmitting?: boolean;
  isDirty?: boolean;
  onSubmit: () => void | Promise<void>;
  submitLabel?: string;
  hideFooter?: boolean;
  children: React.ReactNode;
}

const widthMap = {
  md: 'max-w-[480px]',
  lg: 'max-w-[600px]',
  xl: 'max-w-[760px]'
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function FormDrawer({
  open,
  onClose,
  title,
  description,
  width = 'md',
  isSubmitting,
  isDirty,
  onSubmit,
  submitLabel,
  hideFooter,
  children
}: FormDrawerProps) {
  const { i18n } = useTranslation();

  const tryClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        tryClose();
      }
    };

    document.addEventListener('keydown', handler);

    const previousBodyOverflow = document.body.style.overflow;
    const previousBodyPaddingRight = document.body.style.paddingRight;

    const scrollBarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }

    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.paddingRight = previousBodyPaddingRight;
    };
  }, [open, tryClose]);

  if (!open) return null;
/*******************************RENDERING*********************************** */
  return (
    <>
      <div
        className="fixed inset-0 z-50 animate-fade-in"
        style={{ background: 'var(--overlay-bg)', backdropFilter: 'blur(4px)' }}
        onClick={tryClose}
      />

      <div
        className={cn(
          'fixed inset-y-0 right-0 z-50 w-full flex flex-col animate-slide-in-right bg-(--card)',
          widthMap[width]
        )}
        style={{ borderLeft: '1px solid var(--border)' }}
      >
        <div
          className="flex items-start justify-between p-6 pb-4 shrink-0"
          style={{ borderBottom: '1px solid var(--border)' }}
        >
          <div>
            <h2 className="text-lg font-semibold text-(--foreground)">
              {title}
            </h2>
            {description && (
              <p className="text-[13px] mt-0.5 text-(--muted-foreground)">
                {description}
              </p>
            )}
          </div>
          <Button
            onClick={tryClose}
            className="text-(--muted-foreground) hover:text-(--foreground) transition-opacity"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 scrollbar-discrete">
          {children}
        </div>

        {!hideFooter && (
          <div
            className="shrink-0 p-4 flex justify-end gap-3 bg-(--background)"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={tryClose}
              className="rounded-full hover:bg-(--muted-foreground)/20"
            >
              {i18n.t('common.cancel')}
            </Button>
            <Button
              type="button"
              onClick={onSubmit}
              size="lg"
              disabled={Boolean(isSubmitting) || isDirty === false}
              className="gradient-primary min-w-35 rounded-full shadow-amber font-bold"
            >
              {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {submitLabel || i18n.t('common.save')}
            </Button>
          </div>
        )}
      </div>
    </>
  );
}

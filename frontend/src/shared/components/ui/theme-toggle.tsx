/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { Sun, Moon } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import {
  Tooltip,
  TooltipTrigger
} from '@shared/components/ui/tooltip';
import { useTranslation } from 'react-i18next';
import { useStore } from '@shared/store';

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */

export function ThemeToggle({
  variant = 'compact'
}: {
  variant?: 'compact' | 'cards';
}) {
  const { i18n } = useTranslation();
  const { theme, setTheme, toggleTheme } = useStore();

  if (variant === 'cards') {
    return (
      <div className="grid grid-cols-2 gap-3">
        {(['light', 'dark'] as const).map((mode) => (
          <Button
            key={mode}
            type="button"
            onClick={() => setTheme(mode)}
            aria-pressed={theme === mode}
            className={
              theme === mode
                ? 'border border-(--badge-active-border) bg-(--badge-active-bg) text-(--primary) h-10'
                : 'border border-(--border) bg-(--accent) text-(--foreground) hover:border-(--primary)/20 h-10'
            }
          >
            {mode === 'light' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            <span className="text-sm font-semibold text-current">
              {i18n.t(`theme.${mode}`)}
            </span>
          </Button>
        ))}
      </div>
    );
  }
/*******************************RENDERING*********************************** */
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          size="icon"
          onClick={toggleTheme}
          className="h-8 w-8 rounded-xl hover:bg-(--muted-foreground)/20 transition-colors"
        >
          {theme === 'light' ? (
            <Moon className="h-4 w-4" />
          ) : (
            <Sun className="h-4 w-4" />
          )}
        </Button>
      </TooltipTrigger>
    </Tooltip>
  );
}

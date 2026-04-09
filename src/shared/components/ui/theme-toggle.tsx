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
            onClick={() => setTheme(mode)}
            className={theme === mode ? 'bg-amber-500/8' : ''}
          >
            {mode === 'light' ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            <span className="text-sm font-semibold text-foreground">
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
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="h-8 w-8 rounded-xl hover:text-white"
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

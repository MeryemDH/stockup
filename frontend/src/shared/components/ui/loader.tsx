/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';


/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */

export function Loader() {
  const { i18n } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      <div className="relative flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-(--muted-foreground)" />
        <div className="absolute h-3 w-3 rounded-full bg-primary/30 blur-sm" />
      </div>
      <span className="text-sm text-(--muted-foreground) tracking-wide">
        {i18n.t('errors.loading')}
      </span>
    </div>
  );
}

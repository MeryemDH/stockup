/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { FolderOpen } from 'lucide-react';
import { Button } from '@shared/components/ui/button';

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */

type CategoryEmptyStateProps = {
  hasFilters: boolean;
  onReset: () => void;
};


/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */
export function CategoryEmptyState({
  hasFilters,
  onReset
}: CategoryEmptyStateProps) {
  const { i18n } = useTranslation();
/******************************** RENDERING ******************************* */
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div
        className="h-16 w-16 rounded-2xl flex items-center justify-center"
        style={{ background: '(var(--muted))' }}
      >
        <FolderOpen className="h-7 w-7 text-muted-foreground" />
      </div>
      <div className="text-center">
        <p className="text-sm font-semibold text-foreground">
          {hasFilters
            ? i18n.t('categories.noResults')
            : i18n.t('categories.noCategories')}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {hasFilters
            ? i18n.t('categories.noResultsDesc')
            : i18n.t('categories.noCategoriesDesc')}
        </p>
      </div>
      {hasFilters && (
        <Button
          type="button"
          onClick={onReset}
          className="rounded-xl border px-4 py-2 text-xs font-semibold transition-all hover:border-primary hover:text-primary"
          style={{
            borderColor: '(var(--border))',
            color: '(var(--foreground))'
          }}
        >
          {i18n.t('filters.reset')}
        </Button>
      )}
    </div>
  );
}

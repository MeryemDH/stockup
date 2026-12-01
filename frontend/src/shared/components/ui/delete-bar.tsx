/*---------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { motion } from 'framer-motion';
import { Trash2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@shared/components/ui/button';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type DeleteBarProps = {
  count: number;
  onDeselect: () => void;
  onDelete: () => void;
};
/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function DeleteBar({
  count,
  onDeselect,
  onDelete,
}: DeleteBarProps) {
  const { i18n } = useTranslation();
/** ******************************** RENDERING ******************************* */
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      className="flex items-center justify-between px-4 py-2.5 bg-(--background) border-b border-border"
    >
      <div className="flex items-center gap-2.5">
        <Trash2 className="h-4 w-4 text-(--destructive) shrink-0" />
        <span className="inline-flex items-center justify-center bg-(--destructive)/10 text-(--destructive) text-xs font-medium px-2 py-0.5 rounded-full min-w-6">
          {count}
        </span>
        <span className="text-sm text-(--muted-foreground)">
          {i18n.t('common.selected')}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onDeselect}
          className="gap-1.5 bg-(--accent) text-(--accent-foreground) border border-(--accent-foreground)"
        >
          <X className="h-3.5 w-3.5" />
          {i18n.t('common.deselect')}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="gap-1.5 text-(--destructive) hover:bg-(--destructive-subtle) hover:text-(--destructive) border border-(--destructive)"
        >
          <Trash2 className="h-3.5 w-3.5" />
          {i18n.t('common.deleteSelected', { count })}
        </Button>
      </div>
    </motion.div>
  );
}

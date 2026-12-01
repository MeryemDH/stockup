/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '../..';
import { DiscountNode } from '@features/discounts/types';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type CellDiscountActionsProps = {
  discount: DiscountNode;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function CellDiscountActions({
  discount,
  onEdit,
  onDelete
}: CellDiscountActionsProps) {
  /* ****************************RENDERING************************************* */
  return (
    <div className="flex items-center gap-1">
      <Button
        onClick={(e) => {
          e.stopPropagation();
          onEdit?.(discount.id);
        }}
        className="h-7 w-7 inline-flex items-center justify-center rounded-xl border border-border text-(--muted-foreground) transition-colors hover:text-(--primary) hover:border-(--primary)"
      >
        <Pencil className="h-3.5 w-3.5" />
      </Button>
      <Button
        onClick={(e) => {
          e.stopPropagation();
          onDelete?.(discount.id);
        }}
        className="h-7 w-7 inline-flex items-center justify-center rounded-xl border border-border text-(--muted-foreground) transition-colors hover:text-(--destructive) hover:border-(--destructive) hover:bg-destructive/10"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}

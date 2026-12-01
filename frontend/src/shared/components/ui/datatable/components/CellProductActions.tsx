/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '../../button';

/* -------------------------------------------------------------------------- */
/*                                Types                                      */
/* -------------------------------------------------------------------------- */

type ProductActionsProps = {
  product: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */

export function CellProductsActions({
  product,
  onEdit,
  onDelete
}: ProductActionsProps) {
/********************************* RENDERING ******************************* */
  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 bg-(--accent) text-(--accent-foreground)"
        onClick={(e) => {
          e.stopPropagation();
          onEdit?.(product);
        }}
      >
        <Pencil className="h-3.5 w-3.5" />
      </Button>

      <Button
        variant="destructive"
        size="icon"
        className="h-7 w-7 bg-(--destructive-subtle) text-(--destructive)"
        onClick={(e) => {
          e.stopPropagation();
          onDelete?.(product);
        }}
      >
        <Trash2 className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { Pencil, Trash2 } from 'lucide-react';
import { Button } from '../../button';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */

type InternalUserActionsProps = {
  adminUser: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */

export function CellInternalUserActions({
  adminUser,
  onEdit,
  onDelete
}: InternalUserActionsProps) {
  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 bg-(--accent) text-(--accent-foreground)"
        onClick={(e) => {
          e.stopPropagation();
          onEdit?.(adminUser);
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
          onDelete?.(adminUser);
        }}
      >
        <Trash2 className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}

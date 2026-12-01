/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { Eye, SlidersHorizontal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../..';
import { OrderNode } from '@features/orders/types';
import { router } from '@shared/provider/RouterProvider';

/* -------------------------------------------------------------------------- */
/*                                Types                                      */
/* -------------------------------------------------------------------------- */
type CellOrderActionsProps = {
  order: OrderNode;
  onEdit?: (id: string) => void;
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function CellOrderActions({ order, onEdit }: CellOrderActionsProps) {
  const { i18n } = useTranslation();
/********************************* RENDERING ******************************* */
  return (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        title={i18n.t('orders.view')}
        onClick={(e) => {
          e.stopPropagation();
          router.navigate({ to: `/orders/${order.id}` });
        }}
        className="h-7 w-7 bg-(--accent) text-(--accent-foreground)"
      >
        <Eye className="h-3.5 w-3.5" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        title={i18n.t('orders.updateStatus')}
        onClick={(e) => {
          e.stopPropagation();
          onEdit?.(order.id);
        }}
        className="h-7 w-7 bg-(--accent) text-(--accent-foreground)"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}

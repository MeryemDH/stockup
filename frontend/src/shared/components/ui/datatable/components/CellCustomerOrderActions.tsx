import { Eye } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../..';
import { CustomerOrderSummaryNode } from '@features/customers/types';
import { router } from '@shared/provider/RouterProvider';

type CellCustomerOrderActionsProps = {
  order: CustomerOrderSummaryNode;
};

export function CellCustomerOrderActions({ order }: CellCustomerOrderActionsProps) {
  const { i18n } = useTranslation();

  return (
    <Button
      size="icon"
      className="h-7 w-7 rounded-xl border border-(--border) text-(--muted-foreground) hover:text-(--primary) hover:border-(--primary)"
      title={i18n.t('orders.view')}
      onClick={(e) => {
        e.stopPropagation();
        router.navigate({ to: `/orders/${order.id}` });
      }}
    >
      <Eye className="h-3.5 w-3.5" />
    </Button>
  );
}

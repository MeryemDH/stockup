/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { CustomColumn } from '@shared/components/ui/datatable/index';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import i18n from '@i18n/index';
import { CustomerOrderSummaryNode } from '../types';
import { OrderStatusBadge } from '@shared/components/ui/datatable/components/CellOrderStatusBadge';
import { Button } from '@shared/components/ui';
import { Eye } from 'lucide-react';



/* -------------------------------------------------------------------------- */
/*                                  Columns                                   */
/* -------------------------------------------------------------------------- */
export const customerOrderColumns: CustomColumn<CustomerOrderSummaryNode>[] = [
  {
    key: 'orderNumber',
    title: i18n.t('orders.id'),
    className: 'w-[200px]',
    render: (row) => (
      <span className="text-[13px] font-mono font-bold">
        {row.orderNumber}
      </span>
    )
  },
  {
    key: 'total',
    title: i18n.t('orders.total'),
    className: 'w-[180px]',
    render: (row) => (
      <span className="text-[13px] font-semibold">
        {formatCurrency(row.totalAmount)}
      </span>
    )
  },
  {
    key: 'status',
    title: i18n.t('orders.status'),
    className: 'w-[180px]',
    render: (row) => <OrderStatusBadge status={row.status} />
  },
  {
    key: 'date',
    title: i18n.t('orders.date'),
    className: 'w-[150px]',
    render: (row) => (
      <span className="text-[13px] text-(--muted-foreground)">
        {new Date(row.createdAt).toLocaleDateString()}
      </span>
    )
  },
   {
    key: 'actions',
    title: i18n.t('common.actions'),
    className: 'w-[80px]',
    render: () => (
      <Button
        size="icon"
        className="h-7 w-7 rounded-xl border border-(--border) text-(--muted-foreground) hover:text-(--primary) hover:border-(--primary)"
      >
        <Eye className="h-3.5 w-3.5" />
      </Button>
    )
  }
];

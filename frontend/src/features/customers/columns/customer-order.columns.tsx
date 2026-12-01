/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { CustomColumn } from '@shared/components/ui/datatable/index';
import i18n from '@i18n/index';
/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
export type OrderRow = {
  id: string;
  totalAmount: number;
  status: string;
};
/* -------------------------------------------------------------------------- */
/*                                  Columns                                  */
/* -------------------------------------------------------------------------- */
export const customerOrderColumns: CustomColumn<OrderRow>[] = [
  {
    key: 'id',
    title: i18n.t('orders.id'),
    className: 'w-[200px]',
    render: () => <span className="text-muted-foreground text-[12px]">—</span>
  },  {
    key: 'total',
    title: i18n.t('orders.total'),
    className: 'w-[200px]',
    render: () => <span className="text-muted-foreground text-[12px]">—</span>
  },
  {
    key: 'status',
    title: i18n.t('orders.status'),
    className: 'w-[200px]',
    render: () => <span className="text-muted-foreground text-[12px]">—</span>
  },
  {
    key: 'actions',
    title: i18n.t('common.actions'),
    className: 'w-[80px]',
    render: () => <span className="text-muted-foreground text-[12px]">—</span>
  }
];

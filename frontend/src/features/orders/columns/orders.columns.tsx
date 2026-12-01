/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { OrderNode } from '../types';
import { CustomColumn } from '@shared/components/ui/datatable/index';
import i18n from '@i18n/index';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';

/* -------------------------------------------------------------------------- */
/*                                  Columns                                  */
/* -------------------------------------------------------------------------- */
export const ordersColumns: CustomColumn<OrderNode>[] = [
  {
    key: 'orderNumber',
    title: i18n.t('orders.orderNumber'),
    className: 'w-[160px]',
    render: (row) => (
      <span className="font-mono font-semibold text-sm">{row.orderNumber}</span>
    )
  },
  {
    key: 'username',
    title: i18n.t('orders.customer'),
    className: 'w-[180px]',
    render: (row) => (
      <span className="font-medium">{row.username}</span>
    )
  },
  {
    key: 'createdAt',
    title: i18n.t('orders.date'),
    type: 'OrderDate',
    className: 'w-[160px]'
  },
  {
    key: 'totalAmount',
    title: i18n.t('orders.total'),
    className: 'w-[130px]',
    render: (row) => (
      <span className="font-bold">{formatCurrency(row.totalAmount)}</span>
    )
  },
  {
    key: 'itemCount',
    title: i18n.t('orders.items'),
    type: 'OrderItemCount',
    className: 'w-[100px]'
  },
  {
    key: 'status',
    title: i18n.t('orders.status'),
    type: 'OrderStatusBadge',
    className: 'w-[150px]'
  },
  {
    key: 'actions',
    title: i18n.t('common.actions'),
    type: 'OrderActions',
    className: 'w-[80px]'
  }
];

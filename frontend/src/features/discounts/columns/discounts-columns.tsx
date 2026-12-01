/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { DiscountNode } from '../types';
import { CustomColumn } from '@shared/components/ui/datatable/index';
import i18n from '@i18n/index';
import { DiscountType } from '@shared/types/enum';
import { formatDate } from '@shared/helpers/format-date-helper';

/* -------------------------------------------------------------------------- */
/*                                  Columns                                  */
/* -------------------------------------------------------------------------- */
export const discountColumns: CustomColumn<DiscountNode>[] = [
  {
    key: 'name',
    title: i18n.t('promos.name'),
    className: 'w-[200px]',
    render: (row) => (
      <div className="flex flex-col">
        <span className="font-medium">{row.name}</span>
      </div>
    )
  },
  {
    key: 'discount',
    title: i18n.t('promos.discount'),
    className: 'w-[200px]',
    render: (row) => (
      <span className="gradient-primary  inline-flex items-center text-(--primary-foreground) px-2 py-1 rounded-full text-xs font-semibold whitespace-nowrap shrink-0">
        {String(row.discountType).toUpperCase() === DiscountType.PERCENTAGE
          ? `- ${row.discountValue} %`
          : `- ${row.discountValue.toFixed(2)} TND`}
      </span>
    )
  },
  {
    key: 'products',
    title: i18n.t('promos.products'),
    className: 'w-[200px]',
    type: 'productList'
  },
  {
    key: 'period',
    title: i18n.t('promos.period'),
    type: 'DiscountPeriod',
    className: 'w-[200px]'
  },
  {
    key: 'status',
    title: i18n.t('common.status'),
    type: 'DiscountStatusBadge',
    className: 'w-[200px]'
  },
  {
    key: 'createdAt',
    title: i18n.t('promos.createdAt'),
    className: 'w-[140px]',
    render: (row) => (
      <span className="text-sm text-muted-foreground whitespace-nowrap">
        {formatDate(row.createdAt)}
      </span>
    )
  },
  {
    key: 'actions',
    title: i18n.t('common.actions'),
    type: 'DiscountActions',
    className: 'w-[80px]'
  }
];

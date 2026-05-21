/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { CustomColumn } from '@shared/components/ui/datatable/index';
import i18n from '@i18n/index';
import { MapPin } from 'lucide-react';
import { CustomerNode } from '../types';
import { formatDate } from '@shared/helpers/format-date-helper';
import { StatusBadge } from '@shared/components/ui/status-badge';

/* -------------------------------------------------------------------------- */
/*                                  Columns                                  */
/* -------------------------------------------------------------------------- */
export const customersColumns: CustomColumn<CustomerNode>[] = [
  {
    key: 'customer',
    title: i18n.t('customers.title'),
    type: 'CustomerAvatar',
    className: 'w-[250px]'
  },
  {
    key: 'phone',
    title: i18n.t('customers.phone'),
    className: 'w-[200px]',
    render: (row) => (
      <span className="text-(--muted-foreground) font-mono text-[12px]">
        {row.profile?.phoneNumber ?? '—'}
      </span>
    )
  },
  {
    key: 'city',
    title: i18n.t('customers.city'),
    className: 'w-[150px]',
    render: (row) => (
      <div className="inline-flex items-center gap-1.5 text-(--muted-foreground)">
        <MapPin className="h-3 w-3" />
        {row.profile?.city ?? '—'}
      </div>
    )
  },
  {
    key: 'isVerified',
    title: i18n.t('customers.verified'),
    className: 'w-[150px]',
    type: 'CustomerVerifiedBadge'
  },
  {
    key: 'accountStatus',
    title: i18n.t('common.status'),
    className: 'w-[150px]',
    render: (row) => <StatusBadge status={row.accountStatus} />
  },

    {
    key: 'legalStatus',
    title: i18n.t('common.legalStatus'),
    className: 'w-[150px]',
    type: 'CellLegalStatusBadge'
  },
  {
    key: 'createdAt',
    title: i18n.t('users.createdAt'),
    render: (row) => (
      <div className="text-(--muted-foreground)">
        {formatDate(row?.createdAt, 'PP', i18n.language)}
      </div>
    ),
    className: 'w-[100px] '
  },
  {
    key: 'orders',
    title: i18n.t('customers.orders'),
    className: 'w-[100px] text-center',
    render: (row) => (
      <span className="text-(--muted-foreground) text-[12px]">{row.orderCount}</span>
    )
  },
  {
    key: 'actions',
    title: i18n.t('common.actions'),
    className: 'w-[120px]',
    type: 'CustomerActions'
  }
];

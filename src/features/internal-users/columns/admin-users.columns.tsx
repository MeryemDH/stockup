/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { AdminUserNode } from '../types/index.ts';
import { CustomColumn } from '@shared/components/ui/datatable/index';
import i18n from '@i18n/index';
import { formatDate } from '@shared/helpers/format-date-helper.ts';

/* -------------------------------------------------------------------------- */
/*                                  Columns                                  */
/* -------------------------------------------------------------------------- */
export const adminUsersColumns: CustomColumn<AdminUserNode>[] = [
  {
    key: 'username',
    title: i18n.t('users.username'),
    type: 'username',
    className: 'w-[250px]'
  },
  {
    key: 'email',
    title: i18n.t('users.email'),
    render: (row) => row?.email,
    className: 'w-[250px]'
  },
  {
    key: 'role',
    title: i18n.t('users.role'),
    type: 'RoleBadge',
    className: 'w-[150px]'
  },
  {
    key: 'createdAt',
    title: i18n.t('users.createdAt'),
    render: (row) => formatDate(row?.createdAt, 'PP', i18n.language),
    className: 'w-[150px]'
  },
  {
    key: 'isActive',
    title: i18n.t('common.status'),
    type: 'switchAdminUserStatus',
    className: 'w-[100px]'
  },
  {
    key: 'actions',
    title: i18n.t('common.actions'),
    type: 'AdminUserActions',
    className: 'w-[100px]'
  }
];

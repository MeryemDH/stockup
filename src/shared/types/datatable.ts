import { CustomerNode } from '@features/customers/types';
import { AdminUserNode } from '@features/internal-users/types';
import { ProductNode } from '@features/products/types';

type DatatableTypes = ProductNode | AdminUserNode | CustomerNode;

type ColumnTypeProduct =
  | 'StockBadge'
  | 'StatusSwitch'
  | 'ProductImage'
  | 'CategoryBadges'
  | 'ProductActions'
  | 'CurrencyCell';

type ColumnTypeAdminUser =
  | 'RoleBadge'
  | 'AdminUserActions'
  | 'username'
  | 'switchAdminUserStatus';

type ColumnTypeCustomer =
  | 'CustomerAvatar'
  | 'CustomerPhone'
  | 'CustomerCity'
  | 'CustomerVerifiedBadge'
  | 'CustomerStatusBadge'
  | 'CustomerOrderCount'
  | 'CustomerActions'
  | 'CellLegalStatusBadge';

//*********************************************** COLUMN TYPE ***************************************** */
type ColumnType = ColumnTypeProduct | ColumnTypeAdminUser | ColumnTypeCustomer;

export type { ColumnType, DatatableTypes };

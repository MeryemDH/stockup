import { AdminUserNode } from '@features/internal-users/types';
import { ProductNode } from '@features/products/types';

type DatatableTypes = ProductNode | AdminUserNode;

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

//*********************************************** COLUMN TYPE ***************************************** */
type ColumnType = ColumnTypeProduct | ColumnTypeAdminUser;

export type { ColumnType, DatatableTypes };

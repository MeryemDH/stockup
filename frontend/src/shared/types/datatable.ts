import { CustomerNode } from '@features/customers/types';
import { DiscountNode } from '@features/discounts/types';
import { AdminUserNode } from '@features/internal-users/types';
import { ProductNode } from '@features/products/types';

type DatatableTypes = ProductNode | AdminUserNode | CustomerNode | DiscountNode;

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
  | 'CellLegalStatusBadge'
  | 'CustomerOrderActions';

type ColumnTypeDiscount =
  | 'DiscountPeriod'
  | 'DiscountStatusBadge'
  | 'DiscountActions'
  | 'productList';

type ColumnTypeOrder =
  | 'OrderStatusBadge'
  | 'OrderActions'
  | 'OrderDate'
  | 'OrderTotal'
  | 'OrderItemCount';

//*********************************************** COLUMN TYPE ***************************************** */
type ColumnType =
  | ColumnTypeProduct
  | ColumnTypeAdminUser
  | ColumnTypeCustomer
  | ColumnTypeDiscount
  | ColumnTypeOrder;

export type { ColumnType, DatatableTypes };

import { CustomerNode } from '@features/customers/types';
import { DiscountNode } from '@features/discounts/types';
import { AdminUserNode } from '@features/internal-users/types';
import { ProductNode } from '@features/products/types';
import { CustomNotificationNode } from '@features/custom-notifications/types';

type DatatableTypes =
  | ProductNode
  | AdminUserNode
  | CustomerNode
  | DiscountNode
  | CustomNotificationNode;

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
type ColumnTypeCustomNotification =
  | 'CustomNotifStatusBadge'
  | 'CustomNotifActions'
  | 'CustomNotifImage'
  | 'CustomNotifRecipients';

type ColumnType =
  | ColumnTypeProduct
  | ColumnTypeAdminUser
  | ColumnTypeCustomer
  | ColumnTypeDiscount
  | ColumnTypeOrder
  | ColumnTypeCustomNotification;

export type { ColumnType, DatatableTypes };

/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '../table';
import { Switch } from '../switch';
import { Badge } from '../badge';
import { StockBadge } from '../stock-badge';
import { ColumnType } from '@shared/types/datatable';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { ProductNode } from '@features/products/types';
import fallback from '@assets/fallback.svg';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import i18n from '@i18n/index';
import { Image } from '../image';
import { cn } from '@lib/utils';
import { Checkbox } from '../checkbox';
import { CellProductsActions } from './components/CellProductActions';
import { AdminUserNode } from '@features/internal-users/types';
import { CellRoleBadge } from './components/CellRoleBadge';
import { CellUsername } from './components/CellUsername';
import { CellInternalUserStatusSwitch } from './components/CellInternalUserStatusSwitch';
import { CellInternalUserActions } from './components/CellAdminUsersActions';
import { CellCustomerAvatar } from './components/CellCustomerAvatar';
import { CustomerNode } from '@features/customers/types';
import { CellCustomerActions } from './components/CellCustomerActions';
import { CellCustomerVerifiedBadge } from './components/CellCustomerVerifiedBadge';
import { CellLegalStatusBadge } from './components/CellLegalStatus';
import { UserLegalVerificationStatus } from '@shared/types/enum';
import { DiscountNode } from '@features/discounts/types';
import { CellPeriodProgress } from './components/CellPeriodProgress';
import { CellDiscountStatusBadge } from './components/CellDiscountStatusBadge';
import { CellDiscountActions } from './components/CellDiscountActions';
import { CellDiscountProductList } from './components/CellDiscountProductList';
import { OrderNode } from '@features/orders/types';
import { OrderStatusBadge } from './components/CellOrderStatusBadge';
import { CellOrderActions } from './components/CellOrderActions';
import { CustomerOrderSummaryNode } from '@features/customers/types';
import { CellCustomerOrderActions } from './components/CellCustomerOrderActions';
import { CustomNotificationNode } from '@features/custom-notifications/types';
import { CellCustomNotifStatusBadge } from './components/CellCustomNotifStatusBadge';
import { CellCustomNotifActions } from './components/CellCustomNotifActions';
import { Users } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                                Types                                */
/* -------------------------------------------------------------------------- */

export type CustomColumn<T> = {
  key: string;
  title: string;
  type?: ColumnType;
  className?: string;
  render?: (row: T) => React.ReactNode;
};
type DataTableProps<T> = {
  columns: CustomColumn<T>[];
  data: T[];
  emptyState?: React.ReactNode;
  containerClassName?: string;
  containerStyle?: React.CSSProperties;
  viewportHeightOffset?: number;
  selectedRecords?: T[];
  onSelectedRecordsChange?: (records: T[]) => void;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onRepeat?: (id: string) => void;
  onDelete?: (id: string) => void;
  onRowClick?: (row: T) => void;
};


/* -------------------------------------------------------------------------- */
/*                                components                                 */
/* -------------------------------------------------------------------------- */

function resolveCell<T>(
  row: T,
  col: CustomColumn<T>,
<<<<<<< HEAD
  actions?: { onView?: (id: string) => void; onEdit?: (id: string) => void; onDelete?: (id: string) => void }
=======
  actions?: {
    onView?: (id: string) => void;
    onEdit?: (id: string) => void;
    onRepeat?: (id: string) => void;
    onDelete?: (id: string) => void;
  }
>>>>>>> main
): React.ReactNode {
  if (col.render) return col.render(row);

  const product = row as ProductNode;
  const adminUsers = row as AdminUserNode;
  const customer = row as CustomerNode;
  const discount = row as DiscountNode;
  const order = row as OrderNode;
  const customerOrder = row as CustomerOrderSummaryNode;
  const customNotif = row as CustomNotificationNode;

  switch (col.type as ColumnType) {
/* -------------------------- Product Columns ---------------------------- */
    case 'ProductImage':
      return (
        <Image
          src={product.images?.[0]?.url}
          fallbackSrc={fallback}
          alt={getLocalizedText({
            text: product.productDisplayName,
            language: i18n.language
          })}
          className="h-20 w-20 rounded-lg object-cover"
          loading="lazy"
          decoding="async"
        />
      );

    case 'CategoryBadges':
      return (
        <div className="flex gap-1 flex-wrap">
          {product.categories.map((c) => (
            <Badge key={c.id} variant="outline" className="text-xs">
              {getLocalizedText({
                text: c.categoryDisplayName,
                language: i18n.language
              })}
            </Badge>
          ))}
        </div>
      );

    case 'CurrencyCell':
      return <span className="font-bold">{formatCurrency(product.price)}</span>;

    case 'StockBadge':
      return (
        <StockBadge stock={product.stock} stockStatus={product.stockStatus} />
      );

    case 'StatusSwitch':
      return <Switch checked={product.isActive} />;

    case 'ProductActions':
      return (
        <CellProductsActions
          product={product.id}
          onEdit={actions?.onEdit}
          onDelete={actions?.onDelete}
        />
      );
/* -------------------------- Internal Users Columns ---------------------------- */
    case 'RoleBadge':
      return <CellRoleBadge user={adminUsers.role} />;
    case 'username':
      return <CellUsername username={adminUsers.username} />;
    case 'AdminUserActions':
      return (
        <CellInternalUserActions
          adminUser={adminUsers.id}
          onEdit={actions?.onEdit}
          onDelete={actions?.onDelete}
        />
      );
    case 'switchAdminUserStatus':
      return (
        <CellInternalUserStatusSwitch
          accountStatus={adminUsers.accountStatus}
        />
      );
/* -------------------------- Customer Columns ---------------------------- */
    case 'CustomerAvatar':
      return <CellCustomerAvatar customer={customer} />;

    case 'CustomerVerifiedBadge':
      return (
        <CellCustomerVerifiedBadge isVerified={customer.isVerified ?? false} />
      );

    case 'CustomerActions':
      return (
        <CellCustomerActions customer={customer} onEdit={actions?.onEdit} />
      );
    case 'CustomerOrderActions':
      return <CellCustomerOrderActions order={customerOrder} />;
    case 'CellLegalStatusBadge':
      return (
        <CellLegalStatusBadge
          status={
            customer.profile?.legalVerificationStatus ??
            UserLegalVerificationStatus.PENDING
          }
        />
      );
/* -------------------------- Discount Columns ---------------------------- */
    case 'DiscountPeriod':
      return (
        <CellPeriodProgress
          startDate={discount.startDate}
          endDate={discount.endDate}
        />
      );
    case 'DiscountStatusBadge':
      return <CellDiscountStatusBadge status={discount.status} />;
    case 'DiscountActions':
      return (
        <CellDiscountActions
          discount={discount}
          onEdit={actions?.onEdit}
          onDelete={actions?.onDelete}
        />
      );
    case 'productList':
      return <CellDiscountProductList discount={discount} />;
/* -------------------------- Order Columns ---------------------------- */
    case 'OrderStatusBadge':
      return <OrderStatusBadge status={order.status} />;
    case 'OrderDate':
      return (
        <span className="text-sm text-(--muted-foreground)">
          {new Date(order.createdAt).toLocaleDateString(i18n.language, {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          })}
        </span>
      );
    case 'OrderItemCount':
      return (
        <span className="inline-flex items-center justify-center h-6 w-6 rounded-full bg-(--muted) text-xs font-semibold">
          {order.itemCount}
        </span>
      );
    case 'OrderActions':
      return <CellOrderActions order={order} onEdit={actions?.onEdit} />;

    case 'CustomNotifStatusBadge':
      return <CellCustomNotifStatusBadge status={customNotif.status} />;

    case 'CustomNotifRecipients':
      return customNotif.pushRecipientCount != null ? (
        <div className="flex items-center gap-1.5 text-xs font-semibold text-(--success)">
          <Users className="h-3 w-3" />
          {customNotif.pushRecipientCount.toLocaleString()}
        </div>
      ) : (
        <span className="text-(--muted-foreground) text-xs">—</span>
      );
    case 'CustomNotifActions':
      return (
        <CellCustomNotifActions
          id={customNotif.id}
          status={customNotif.status}
          onView={actions?.onView}
          onEdit={actions?.onEdit}
<<<<<<< HEAD
=======
          onRepeat={actions?.onRepeat}
>>>>>>> main
          onDelete={actions?.onDelete}
        />
      );

    default:
      return null;
  }
}

export function DataTable<T extends { id: string | number }>({
  columns,
  data,
  containerClassName,
  containerStyle,
  viewportHeightOffset,
  onView,
  onEdit,
  onRepeat,
  onDelete,
  onRowClick,
  emptyState,
  selectedRecords = [],
  onSelectedRecordsChange
}: DataTableProps<T>) {
  const isSelectable = !!onSelectedRecordsChange;

  const isAllSelected =
    data.length > 0 && selectedRecords.length === data.length;
  const isIndeterminate =
    selectedRecords.length > 0 && selectedRecords.length < data.length;

  const toggleAll = () => {
    if (isAllSelected) onSelectedRecordsChange?.([]);
    else onSelectedRecordsChange?.(data);
  };

  const toggleRow = (row: T) => {
    const isSelected = selectedRecords.some((r) => r.id === row.id);
    if (isSelected)
      onSelectedRecordsChange?.(selectedRecords.filter((r) => r.id !== row.id));
    else onSelectedRecordsChange?.([...selectedRecords, row]);
  };

  const computedContainerStyle =
    viewportHeightOffset != null
      ? { height: `calc(100dvh - ${viewportHeightOffset}px)` }
      : undefined;

  return (
    <Table
      containerClassName={containerClassName}
      containerStyle={{ ...computedContainerStyle, ...containerStyle }}
    >
      <TableHeader>  
        <TableRow>
          {isSelectable && (
            <TableHead className="w-10">
              <Checkbox
                checked={isAllSelected}
                ref={(el) => {
                  if (el)
                    (el as HTMLButtonElement).dataset.state = isIndeterminate
                      ? 'indeterminate'
                      : isAllSelected
                        ? 'checked'
                        : 'unchecked';
                }}
                onCheckedChange={toggleAll}
                aria-label="Select all"
              />
            </TableHead>
          )}
          {columns.map((col) => (
            <TableHead
              key={col.key}
              className={cn('text-(--foreground)', col.className)}
            >
              {col.title}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.length === 0 ? (
          <TableRow>
            <TableCell
              colSpan={columns.length + (isSelectable ? 1 : 0)}
              className="h-48 text-center"
            >
              {emptyState ?? (
                <span className="text-(--muted-foreground) text-sm">
                  No data available
                </span>
              )}
            </TableCell>
          </TableRow>
        ) : (
          data.map((row) => {
            const isSelected = selectedRecords.some((r) => r.id === row.id);
            return (
              <TableRow
                key={row.id}
                className={cn(
                  'border-(--border) hover:bg-(--muted)/30',
                  onRowClick && 'cursor-pointer'
                )}
                onClick={() => onRowClick?.(row)}
              >
                {isSelectable && (
                  <TableCell
                    className="w-10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => toggleRow(row)}
                      aria-label="Select row"
                    />
                  </TableCell>
                )}
                {columns.map((col) => (
                  <TableCell key={col.key} className={col.className}>
<<<<<<< HEAD
                    {resolveCell(row, col, { onView, onEdit, onDelete })}
=======
                    {resolveCell(row, col, { onView, onEdit, onRepeat, onDelete })}
>>>>>>> main
                  </TableCell>
                ))}
              </TableRow>
            );
          })
        )}
      </TableBody>
    </Table>
  );
}

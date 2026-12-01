/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Clock,
  CheckCircle,
  Truck,
  Package,
  XCircle,
  RefreshCcw
} from 'lucide-react';
import { FormDrawer } from '@shared/components/ui/form-drawer';
import { Textarea } from '@shared/components/ui/textarea';
import { OrderStatusBadge } from '@shared/components/ui/datatable/components/CellOrderStatusBadge';
import { cn } from '@lib/utils';
import { OrderStatus } from '@shared/types/enum';
import type { OrderNode } from '../types';
import { useUpdateOrderStatusMutation } from '../api/update-order-status';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';

/* -------------------------------------------------------------------------- */
/*                                  Constants                                 */
/* -------------------------------------------------------------------------- */

const VALID_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  [OrderStatus.PENDING]: [OrderStatus.CONFIRMED, OrderStatus.CANCELLED],
  [OrderStatus.CONFIRMED]: [OrderStatus.SHIPPED, OrderStatus.CANCELLED],
  [OrderStatus.SHIPPED]: [OrderStatus.DELIVERED],
  [OrderStatus.DELIVERED]: [OrderStatus.REFUNDED],
  [OrderStatus.CANCELLED]: [],
  [OrderStatus.REFUNDED]: []
};

const STATUS_OPTIONS: {
  value: OrderStatus;
  icon: React.ElementType;
  descKey: string;
}[] = [
  { value: OrderStatus.PENDING, icon: Clock, descKey: 'orders.desc.pending' },
  {
    value: OrderStatus.CONFIRMED,
    icon: CheckCircle,
    descKey: 'orders.desc.confirmed'
  },
  { value: OrderStatus.SHIPPED, icon: Truck, descKey: 'orders.desc.shipped' },
  {
    value: OrderStatus.DELIVERED,
    icon: Package,
    descKey: 'orders.desc.delivered'
  },
  {
    value: OrderStatus.CANCELLED,
    icon: XCircle,
    descKey: 'orders.desc.cancelled'
  },
  {
    value: OrderStatus.REFUNDED,
    icon: RefreshCcw,
    descKey: 'orders.desc.refunded'
  }
];

/* -------------------------------------------------------------------------- */
/*                                  Types                                    */
/* -------------------------------------------------------------------------- */

type OrderStatusDrawerProps = {
  open: boolean;
  onClose: () => void;
  order: OrderNode | null;
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */

export function OrderStatusDrawer({
  open,
  onClose,
  order
}: OrderStatusDrawerProps) {
  const { i18n } = useTranslation();
  const [selected, setSelected] = useState<OrderStatus | ''>('');
  const [note, setNote] = useState('');

  /******************************** HOOKS ******************************* */
  const { mutate: updateStatus, isPending } = useUpdateOrderStatusMutation({
    mutationConfig: {
      onSuccess: () => {
        showSuccessNotification(i18n.t('orders.statusUpdated'));
        setSelected('');
        setNote('');
        onClose();
      }
    }
  });

  useEffect(() => {
    if (order) {
      setNote(order.internalNote ?? '');
      setSelected('');
    }
  }, [order]);


  if (!order) return null;
  const validNext = VALID_TRANSITIONS[order.status] ?? [];

  /********************************* HANDLERS ******************************* */

  const handleSubmit = () => {
    if (!selected) return;
    updateStatus({ orderId: order.id, body: { status: selected } });
  };

  /********************************* RENDERING ******************************* */
  return (
    <FormDrawer
      open={open}
      onClose={onClose}
      title={i18n.t('orders.updateStatus')}
      description={order.orderNumber}
      width="lg"
      onSubmit={handleSubmit}
      submitLabel={i18n.t('orders.updateStatus')}
      isSubmitting={isPending}
      isDirty={selected ? true : false}
    >
      <div className="space-y-5">
        {/* Current status */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-(--muted-foreground)">
            {i18n.t('orders.currentStatus')} :
          </span>
          <OrderStatusBadge status={order.status} />
        </div>

        {/* New status picker */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3">
            {i18n.t('orders.newStatus')}
          </p>
          <div className="space-y-2">
            {STATUS_OPTIONS.map(({ value, icon: Icon, descKey }) => {
              const disabled =
                !validNext.includes(value) && value !== order.status;
              const isSelected = selected === value;
              const isCurrent = value === order.status;
              return (
                <button
                  key={value}
                  type="button"
                  disabled={disabled}
                  onClick={() => !isCurrent && setSelected(value)}
                  className={cn(
                    'w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all',
                    disabled
                      ? 'opacity-30 cursor-not-allowed border-transparent'
                      : isCurrent
                        ? 'border-(--primary) bg-(--primary)/15 text-(--primary) cursor-default'
                        : isSelected
                          ? 'border-(--primary)/40 bg-(--primary)/10 cursor-pointer'
                          : 'border-(--border) hover:border-(--primary)/30 cursor-pointer'
                  )}
                >
                  <Icon
                    className={cn(
                      'h-5 w-5 shrink-0 mt-0.5',
                      isSelected
                        ? 'text-(--primary)'
                        : 'text-(--muted-foreground)'
                    )}
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={cn(
                        'text-sm font-medium truncate',
                        isSelected ? 'text-(--primary)' : 'text-(--foreground)'
                      )}
                    >
                      {i18n.t(`orders.${value.toLowerCase()}`)}
                      {isCurrent && (
                        <span className="ml-2 text-[10px] text-(--muted-foreground) font-normal">
                          ({i18n.t('orders.current')})
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-(--muted-foreground) truncate">
                      {i18n.t(descKey)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Internal note */}
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-2">
            {i18n.t('orders.internalNote')}
          </p>
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={i18n.t('orders.notePlaceholder')}
            rows={3}
          />
        </div>
      </div>
    </FormDrawer>
  );
}

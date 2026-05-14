/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import {
  Clock,
  CheckCircle,
  Truck,
  Package,
  XCircle,
  RefreshCcw
} from 'lucide-react';
import { OrderStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                  Constants                                 */
/* -------------------------------------------------------------------------- */

const LIFECYCLE_STEPS: { status: OrderStatus; icon: React.ElementType }[] = [
  { status: OrderStatus.PENDING, icon: Clock },
  { status: OrderStatus.CONFIRMED, icon: CheckCircle },
  { status: OrderStatus.SHIPPED, icon: Truck },
  { status: OrderStatus.DELIVERED, icon: Package }
];

const TERMINAL_STEPS: { status: OrderStatus; icon: React.ElementType }[] = [
  { status: OrderStatus.CANCELLED, icon: XCircle },
  { status: OrderStatus.REFUNDED, icon: RefreshCcw }
];

const STATUS_ORDER: Record<OrderStatus, number> = {
  [OrderStatus.PENDING]: 0,
  [OrderStatus.CONFIRMED]: 1,
  [OrderStatus.SHIPPED]: 2,
  [OrderStatus.DELIVERED]: 3,
  [OrderStatus.CANCELLED]: -1,
  [OrderStatus.REFUNDED]: -1
};

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */

type OrderLifecycleProps = {
  status: OrderStatus;
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */

export function OrderLifecycle({ status }: OrderLifecycleProps) {
  const { i18n } = useTranslation();

  const isTerminal =
    status === OrderStatus.CANCELLED || status === OrderStatus.REFUNDED;
  const currentIndex = STATUS_ORDER[status];

  if (isTerminal) {
    const terminalStep = TERMINAL_STEPS.find((s) => s.status === status)!;
    const Icon = terminalStep.icon;
    const isRefunded = status === OrderStatus.REFUNDED;
    /********************************* RENDERING ******************************* */
    return (
      <div
        className={`w-full rounded-xl border px-4 py-3 flex items-center gap-3 ${
          isRefunded
            ? 'border-(--border) bg-(--muted)/40'
            : 'border-(--destructive)/30 bg-(--destructive)/5'
        }`}
      >
        <div
          className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
            isRefunded ? 'bg-(--muted)' : 'bg-(--destructive)/15'
          }`}
        >
          <Icon
            className={`h-5 w-5 ${
              isRefunded ? 'text-(--muted-foreground)' : 'text-(--destructive)'
            }`}
          />
        </div>
        <div>
          <p
            className={`text-sm font-semibold ${
              isRefunded ? 'text-(--foreground)' : 'text-(--destructive)'
            }`}
          >
            {i18n.t(`orders.${status.toLowerCase()}`)}
          </p>
          <p className="text-xs text-(--muted-foreground) mt-0.5">
            {i18n.t(`orders.desc.${status.toLowerCase()}`)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center gap-0">
      {LIFECYCLE_STEPS.map(({ status: stepStatus, icon: Icon }, idx) => {
        const isDone = currentIndex > idx;
        const isCurrent = currentIndex === idx;
        const isLast = idx === LIFECYCLE_STEPS.length - 1;

        return (
          <div key={stepStatus} className="flex items-center ">
            {/* Step circle */}
            <div className="flex flex-col items-center justify-center gap-1.5">
              <div
                className={`h-9 w-9 rounded-full flex items-center justify-center transition-all ${
                  isDone
                    ? 'bg-(--primary) text-white'
                    : isCurrent
                      ? 'bg-(--primary)/15 text-(--primary) ring-2 ring-(--primary)/40'
                      : 'bg-(--muted) text-(--muted-foreground)'
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span
                className={`text-[10px] font-medium whitespace-nowrap ${
                  isDone || isCurrent
                    ? 'text-(--primary)'
                    : 'text-(--muted-foreground)'
                }`}
              >
                {i18n.t(`orders.${stepStatus.toLowerCase()}`)}
              </span>
            </div>

            {/* Connector line */}
            {!isLast && (
              <div
                className={`h-0.5 w-12 mx-1 self-start mt-4.5 rounded-full transition-all ${
                  isDone ? 'bg-(--primary)' : 'bg-(--border)'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import type React from 'react';
import type { NotificationType } from '@shared/types/notification';
import {
  ShoppingCart,
  XCircle,
  AlertTriangle,
  Tag,
  RefreshCw
} from 'lucide-react';
/* -------------------------------------------------------------------------- */
/*                              Notification Type config                       */
/* -------------------------------------------------------------------------- */

export const NOTIFICATION_TYPE_CONFIG: Record<
  NotificationType,
  { icon: React.ElementType; colorClass: string; bgClass: string }
> = {
  NEW_ORDER: {
    icon: ShoppingCart,
    colorClass: 'text-(--primary)',
    bgClass: 'bg-(--primary)/10'
  },
  LOW_STOCK: {
    icon: AlertTriangle,
    colorClass: 'text-(--warning)',
    bgClass: 'bg-(--warning)/10'
  },
  OUT_OF_STOCK: {
    icon: XCircle,
    colorClass: 'text-(--destructive)',
    bgClass: 'bg-(--destructive)/10'
  },
  PROMOTION: {
    icon: Tag,
    colorClass: 'text-(--info)',
    bgClass: 'bg-(--info)/10'
  },
  ORDER_PLACED: {
    icon: ShoppingCart,
    colorClass: 'text-(--primary)',
    bgClass: 'bg-(--primary)/10'
  },
  ORDER_STATUS_CHANGED: {
    icon: RefreshCw,
    colorClass: 'text-(--info)',
    bgClass: 'bg-(--info)/10'
  }
};

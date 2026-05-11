import { useTranslation } from 'react-i18next';
import {
  ShoppingCart,
  UserPlus,
  RefreshCw,
  Package,
  Tag,
  LayoutGrid,
} from 'lucide-react';
import {
  useRecentActivity,
  useUserActivity,
  ActivityItem,
  ActivityType,
  UserActivityItem,
  UserActivityType,
} from '@features/dashboard/api/get-recent-activity';

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */
function formatRelativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'now';
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.floor(hours / 24)}d`;
}

/* -------------------------------------------------------------------------- */
/*                           Skeleton loading row                             */
/* -------------------------------------------------------------------------- */
function SkeletonRows() {
  return (
    <div className="space-y-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 py-2.5">
          <div className="h-8 w-8 rounded-full bg-(--muted) animate-pulse shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3 w-2/3 rounded bg-(--muted) animate-pulse" />
            <div className="h-2.5 w-1/3 rounded bg-(--muted) animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                        General activity row (own profile)                  */
/* -------------------------------------------------------------------------- */
const generalIconConfig: Record<
  ActivityType,
  { icon: React.ElementType; bg: string; color: string }
> = {
  NEW_ORDER: { icon: ShoppingCart, bg: 'bg-blue-500/10', color: 'text-blue-500' },
  NEW_CUSTOMER: { icon: UserPlus, bg: 'bg-green-500/10', color: 'text-green-500' },
  ORDER_STATUS_CHANGED: { icon: RefreshCw, bg: 'bg-yellow-500/10', color: 'text-yellow-500' },
};

function GeneralActivityRow({ item }: { item: ActivityItem }) {
  const { i18n } = useTranslation();
  const { icon: Icon, bg, color } = generalIconConfig[item.type];

  const description = {
    NEW_ORDER: `${i18n.t('dashboard.newOrder')} ${item.orderNumber ?? ''}`,
    NEW_CUSTOMER: i18n.t('dashboard.newCustomer'),
    ORDER_STATUS_CHANGED: `${i18n.t('dashboard.orderStatusChanged')} ${item.orderStatus ?? ''}`,
  }[item.type];

  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-(--border) last:border-0">
      <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${bg}`}>
        <Icon className={`h-3.5 w-3.5 ${color}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-snug">
          <span className="font-semibold text-(--foreground)">@{item.username}</span>{' '}
          <span className="text-(--muted-foreground) text-xs">{description}</span>
        </p>
        <div className="mt-1 flex items-center gap-2">
          <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-full ${
            item.actorType === 'CUSTOMER'
              ? 'bg-blue-500/10 text-blue-500'
              : 'bg-orange-500/10 text-orange-500'
          }`}>
            {item.actorType === 'CUSTOMER'
              ? i18n.t('dashboard.customerActivity')
              : i18n.t('dashboard.staffActivity')}
          </span>
          <span className="text-[11px] text-(--muted-foreground)">
            {formatRelativeTime(item.createdAt)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                      User-specific activity row (internal user profile)    */
/* -------------------------------------------------------------------------- */
const userIconConfig: Record<
  UserActivityType,
  { icon: React.ElementType; bg: string; color: string; label: string }
> = {
  CREATED_PRODUCT:  { icon: Package,    bg: 'bg-green-500/10',  color: 'text-green-500',  label: 'dashboard.createdProduct'  },
  UPDATED_PRODUCT:  { icon: Package,    bg: 'bg-blue-500/10',   color: 'text-blue-500',   label: 'dashboard.updatedProduct'  },
  CREATED_CATEGORY: { icon: LayoutGrid, bg: 'bg-green-500/10',  color: 'text-green-500',  label: 'dashboard.createdCategory' },
  UPDATED_CATEGORY: { icon: LayoutGrid, bg: 'bg-blue-500/10',   color: 'text-blue-500',   label: 'dashboard.updatedCategory' },
  CREATED_DISCOUNT: { icon: Tag,        bg: 'bg-green-500/10',  color: 'text-green-500',  label: 'dashboard.createdDiscount' },
  UPDATED_DISCOUNT: { icon: Tag,        bg: 'bg-blue-500/10',   color: 'text-blue-500',   label: 'dashboard.updatedDiscount' },
};

function UserActivityRow({ item }: { item: UserActivityItem }) {
  const { i18n } = useTranslation();
  const { icon: Icon, bg, color, label } = userIconConfig[item.type];

  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-(--border) last:border-0">
      <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${bg}`}>
        <Icon className={`h-3.5 w-3.5 ${color}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm leading-snug text-(--foreground)">
          <span className="font-medium">{i18n.t(label)}</span>{' '}
          <span className="text-(--muted-foreground) text-xs">— {item.entityName}</span>
        </p>
        <span className="text-[11px] text-(--muted-foreground)">
          {formatRelativeTime(item.createdAt)}
        </span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                            Empty state                                     */
/* -------------------------------------------------------------------------- */
function EmptyState() {
  const { i18n } = useTranslation();
  return (
    <p className="py-8 text-center text-sm text-(--muted-foreground)">
      {i18n.t('dashboard.noActivity')}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/*                          General activity feed                             */
/* -------------------------------------------------------------------------- */
function GeneralActivityFeed({ className }: { className?: string }) {
  const { data, isLoading } = useRecentActivity({ limit: 15 });
  const items = data?.data?.items ?? [];

  if (isLoading) return <SkeletonRows />;
  if (items.length === 0) return <EmptyState />;

  return (
    <div className={`overflow-y-auto scrollbar-discrete pr-1 ${className ?? 'max-h-80'}`}>
      {items.map((item, idx) => (
        <GeneralActivityRow key={`${item.type}-${item.userId}-${idx}`} item={item} />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                         User-specific activity feed                        */
/* -------------------------------------------------------------------------- */
function UserSpecificActivityFeed({ userId, className }: { userId: string; className?: string }) {
  const { data, isLoading } = useUserActivity({ userId, limit: 15 });
  const items = data?.data?.items ?? [];

  if (isLoading) return <SkeletonRows />;
  if (items.length === 0) return <EmptyState />;

  return (
    <div className={`overflow-y-auto scrollbar-discrete pr-1 ${className ?? 'max-h-80'}`}>
      {items.map((item, idx) => (
        <UserActivityRow key={`${item.type}-${item.entityId}-${idx}`} item={item} />
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                           Main exported component                          */
/* -------------------------------------------------------------------------- */
export function RecentActivityCard({ userId, className }: { userId?: string; className?: string }) {
  if (userId) return <UserSpecificActivityFeed userId={userId} className={className} />;
  return <GeneralActivityFeed className={className} />;
}

import { useTranslation } from 'react-i18next';
import { ShoppingCart, UserPlus, RefreshCw, Activity } from 'lucide-react';
import { useRecentActivity } from '../api/get-recent-activity';
import { ActivityType ,ActivityItem} from '../types';

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */
function formatRelativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

const iconConfig: Record<
  ActivityType,
  { icon: React.ElementType; bg: string; color: string }
> = {
  NEW_ORDER: {
    icon: ShoppingCart,
    bg: 'bg-blue-500/10',
    color: 'text-blue-500'
  },
  NEW_CUSTOMER: {
    icon: UserPlus,
    bg: 'bg-green-500/10',
    color: 'text-green-500'
  },
  ORDER_STATUS_CHANGED: {
    icon: RefreshCw,
    bg: 'bg-yellow-500/10',
    color: 'text-yellow-500'
  }
};

/* -------------------------------------------------------------------------- */
/*                               Activity Item                                */
/* -------------------------------------------------------------------------- */
function ActivityRow({ item }: { item: ActivityItem }) {
  const { i18n } = useTranslation();
  const { icon: Icon, bg, color } = iconConfig[item.type];

  const description = (() => {
    if (item.type === 'NEW_ORDER')
      return `${i18n.t('dashboard.newOrder')} ${item.orderNumber ?? ''}`;
    if (item.type === 'NEW_CUSTOMER') return i18n.t('dashboard.newCustomer');
    return `${i18n.t('dashboard.orderStatusChanged')} ${item.orderStatus ?? ''}`;
  })();

  const tag =
    item.actorType === 'CUSTOMER'
      ? i18n.t('dashboard.customerActivity')
      : i18n.t('dashboard.staffActivity');

  return (
    <div className="flex items-start gap-3 py-3 border-b border-(--border) last:border-0">
      <div
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${bg}`}
      >
        <Icon className={`h-4 w-4 ${color}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-(--foreground)">
          <span className="font-semibold">@{item.username}</span>{' '}
          <span className="text-(--muted-foreground)">{description}</span>
        </p>
        <div className="mt-0.5 flex items-center gap-2">
          <span
            className={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full ${
              item.actorType === 'CUSTOMER'
                ? 'bg-blue-500/10 text-blue-500'
                : 'bg-orange-500/10 text-orange-500'
            }`}
          >
            {tag}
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
/*                              Main Component                                */
/* -------------------------------------------------------------------------- */
export function RecentActivity() {
  const { i18n } = useTranslation();
  const { data, isLoading } = useRecentActivity(15);
  const items = data?.pages.flatMap((p) => p.data.items) ?? [];

  return (
    <div className="rounded-xl border border-(--border) bg-(--card) p-5">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="h-4 w-4 text-(--muted-foreground)" />
        <h2 className="text-sm font-semibold text-(--foreground)">
          {i18n.t('dashboard.recentActivity')}
        </h2>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-start gap-3 py-3">
              <div className="h-8 w-8 rounded-full bg-(--muted) animate-pulse shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-3/4 rounded bg-(--muted) animate-pulse" />
                <div className="h-2.5 w-1/3 rounded bg-(--muted) animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className="py-8 text-center text-sm text-(--muted-foreground)">
          {i18n.t('dashboard.noActivity')}
        </p>
      ) : (
        <div>
          {items.map((item, idx) => (
            <ActivityRow
              key={`${item.type}-${item.userId}-${idx}`}
              item={item}
            />
          ))}
        </div>
      )}
    </div>
  );
}

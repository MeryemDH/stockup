import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Bell,
  ShoppingCart,
  XCircle,
  AlertTriangle,
  FileText,
  UserX,
  Check
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { fr, enUS } from 'date-fns/locale';
import { mockNotifications } from '../mock/mock-notification';
import { Button } from '@shared/components/ui/button';
import { router } from '@shared/provider/RouterProvider';
import type { Notification } from '@shared/types/notification';
import { useStore } from '@shared/store';

const TYPE_CONFIG: Record<
  Notification['type'],
  { icon: React.ElementType; colorClass: string; bgClass: string }
> = {
  ORDER_NEW: {
    icon: ShoppingCart,
    colorClass: 'text-(--primary)',
    bgClass: 'bg-(--primary)/10'
  },
  ORDER_CANCELLED: {
    icon: XCircle,
    colorClass: 'text-(--destructive)',
    bgClass: 'bg-(--destructive)/10'
  },
  STOCK_LOW: {
    icon: AlertTriangle,
    colorClass: 'text-(--warning)',
    bgClass: 'bg-(--warning)/10'
  },
  REPORT_READY: {
    icon: FileText,
    colorClass: 'text-(--info)',
    bgClass: 'bg-(--info)/10'
  },
  USER_BLOCKED: {
    icon: UserX,
    colorClass: 'text-(--destructive)',
    bgClass: 'bg-(--destructive)/10'
  }
};

export function NotificationBell() {
  const { i18n } = useTranslation();
  const { language } = useStore();
  const locale = language === 'fr' ? fr : enUS;
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [tab, setTab] = useState<'all' | 'unread'>('all');
  const ref = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const markRead = (id: string) =>
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleClick = (n: Notification) => {
    markRead(n.id);
    if (n.metadata?.orderId) router.navigate({ to: '/orders' });
    else if (n.metadata?.productId) router.navigate({ to: '/products' });
    setOpen(false);
  };

  const filtered =
    tab === 'unread' ? notifications.filter((n) => !n.isRead) : notifications;

  return (
    <div className="relative" ref={ref}>
      <Button
        size="icon"
        className="rounded-xl relative text-(--muted-foreground) hover:text-(--foreground) hover:bg-(--muted-foreground)/20"
        onClick={() => setOpen(!open)}
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-4 min-w-4 rounded-full text-[10px] font-bold flex items-center justify-center px-1 animate-pulse gradient-primary text-(--primary-foreground)">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </Button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-95 max-h-120 rounded-xl overflow-hidden z-50 animate-fade-in bg-(--card) border border-(--border) shadow-lg">
          <div className="flex items-center justify-between p-4 border-b border-(--border)">
            <h3 className="font-bold text-sm text-(--foreground)">
              {i18n.t('notifications.title')}
            </h3>
            {unreadCount > 0 && (
              <Button
                size="sm"
                onClick={markAllRead}
                className="text-xs h-7 text-(--primary) hover:bg-(--muted-foreground)/20 rounded-xl"
              >
                <Check className="h-3 w-3 mr-1" />
                {i18n.t('notifications.markAllRead')}
              </Button>
            )}
          </div>

          <div className="flex border-b border-(--border)">
            {(['all', 'unread'] as const).map((t2) => (
              <button
                key={t2}
                onClick={() => setTab(t2)}
                className={`flex-1 py-2 text-xs font-semibold transition-colors ${
                  tab === t2
                    ? 'border-b-2 border-(--primary) text-(--primary)'
                    : 'text-(--muted-foreground)'
                }`}
              >
                {t2 === 'all'
                  ? i18n.t('notifications.all')
                  : i18n.t('notifications.unread')}
                {t2 === 'unread' && unreadCount > 0 && (
                  <span className="ml-1 rounded-full px-1.5 text-[10px] font-bold bg-(--primary)/20 text-(--primary)">
                    {unreadCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="overflow-y-auto max-h-85 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-(--border) [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-(--muted-foreground)/40">
            {filtered.length === 0 ? (
              <div className="p-8 text-center">
                <Bell className="h-8 w-8 mx-auto mb-2 text-(--muted-foreground)" />
                <p className="text-sm text-(--muted-foreground)">
                  {i18n.t('notifications.empty')}
                </p>
              </div>
            ) : (
              filtered.map((n) => {
                const cfg = TYPE_CONFIG[n.type];
                const Icon = cfg.icon;
                return (
                  <button
                    key={n.id}
                    onClick={() => handleClick(n)}
                    className={`w-full flex items-start gap-3 p-3 text-left transition-colors border-b border-(--border)/50 hover:bg-accent border-l-2 ${
                      !n.isRead
                        ? 'bg-var(--unread-row-bg) border-l-(--primary)'
                        : 'border-l-transparent'
                    }`}
                  >
                    <div
                      className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${cfg.bgClass}`}
                    >
                      <Icon className={`h-4 w-4 ${cfg.colorClass}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate text-(--foreground)">
                        {n.title}
                      </p>
                      <p className="text-xs line-clamp-2 text-(--muted-foreground)">
                        {n.message}
                      </p>
                      <p className="text-[11px] mt-0.5 text-(--muted-foreground)">
                        {formatDistanceToNow(new Date(n.createdAt), {
                          addSuffix: true,
                          locale
                        })}
                      </p>
                    </div>
                    {!n.isRead && (
                      <div className="h-2 w-2 rounded-full shrink-0 mt-1.5 bg-(--primary)" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

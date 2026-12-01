import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Bell,
  Check,
  Trash2,
  CheckSquare,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@shared/components/ui/button';
import { router } from '@shared/provider/RouterProvider';
import { useGetNotifications } from '../api/get-notifications';
import { useGetUnreadCount } from '../api/get-unread-count';
import { useMarkAsReadMutation } from '../api/mark-as-read';
import { useMarkAllReadMutation } from '../api/mark-all-read';
import { useDeleteNotificationsMutation } from '../api/delete-notifications';
import { useNotificationStream } from '../../../shared/hooks/use-notification-stream';
import { useStore } from '@shared/store';
import { LanguageCodeEnum } from '@shared/enums/language-code';
import { NotificationNode } from '../types';
import { NOTIFICATION_TYPE_CONFIG } from '../constants/notification-types';

/* -------------------------------------------------------------------------- */
/*                               Component                                    */
/* -------------------------------------------------------------------------- */

export function NotificationBell() {
  const { i18n } = useTranslation();
  const { language } = useStore();
  const lang = language === 'en' ? LanguageCodeEnum.EN : LanguageCodeEnum.FR;

  useNotificationStream();

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'all' | 'unread'>('all');
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  const [allNotifications, setAllNotifications] = useState<NotificationNode[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  /* ─── Queries ─────────────────────────────────────────────────────────── */

  const { data: notificationsData, isFetching } = useGetNotifications({
    queryParamsInput: {
      limit: 10,
      lang,
      cursor,
      ...(tab === 'unread' && { unreadOnly: true })
    }
  });

  const { data: unreadData } = useGetUnreadCount();

  useEffect(() => {
    if (!notificationsData) return;
    const newNodes = notificationsData.data.nodes;
    setAllNotifications((prev) => (cursor ? [...prev, ...newNodes] : newNodes));
  }, [notificationsData]);

  useEffect(() => {
    setCursor(undefined);
    setAllNotifications([]);
  }, [tab]);

  const notifications: NotificationNode[] = allNotifications;
  const hasNextPage = notificationsData?.data.pageInfo.hasNextPage ?? false;
  const nextCursor = notificationsData?.data.pageInfo.nextCursor ?? undefined;
  const unreadCount = unreadData?.data.count ?? 0;

  /* ─── Mutations ───────────────────────────────────────────────────────── */

  const { mutate: markRead } = useMarkAsReadMutation();
  const { mutate: markAll } = useMarkAllReadMutation();
  const { mutate: deleteMany } = useDeleteNotificationsMutation();

  /* ─── Close on outside click ─────────────────────────────────────────── */

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        exitSelectMode();
      }
    };
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  /* ─── Handlers ────────────────────────────────────────────────────────── */

  const exitSelectMode = () => {
    setSelectMode(false);
    setSelected(new Set());
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleMarkAllRead = () => markAll(undefined);

  const handleDeleteOne = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteMany([id]);
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleDeleteSelected = () => {
    deleteMany([...selected]);
    exitSelectMode();
  };

  const handleClick = (n: NotificationNode) => {
    if (selectMode) {
      toggleSelect(n.id);
      return;
    }
    if (!n.isRead) markRead(n.id);
    if (n.data?.orderNumber) router.navigate({ to: '/orders' });
    else if (n.data?.productId) router.navigate({ to: '/products' });
    setOpen(false);
  };

  /* ─── Render ──────────────────────────────────────────────────────────── */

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
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-(--border)">
            <h3 className="font-bold text-sm text-(--foreground)">
              {i18n.t('notifications.title')}
            </h3>
            <div className="flex items-center gap-1">
              {!selectMode && unreadCount > 0 && (
                <Button
                  size="sm"
                  onClick={handleMarkAllRead}
                  className="text-xs h-7 text-(--primary) hover:bg-(--muted-foreground)/20 rounded-xl"
                >
                  <Check className="h-3 w-3 mr-1" />
                  {i18n.t('notifications.markAllRead')}
                </Button>
              )}
              {notifications.length > 0 &&
                (selectMode ? (
                  <Button
                    size="sm"
                    onClick={exitSelectMode}
                    className="text-xs h-7 text-(--muted-foreground) hover:bg-(--muted-foreground)/20 rounded-xl"
                  >
                    {i18n.t('notifications.cancel')}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={() => setSelectMode(true)}
                    className="text-xs h-7 text-(--muted-foreground) hover:bg-(--muted-foreground)/20 rounded-xl"
                  >
                    <CheckSquare className="h-3 w-3 mr-1" />
                    {i18n.t('notifications.select')}
                  </Button>
                ))}
            </div>
          </div>

          {/* Tabs */}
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

          {/* Delete selected bar */}
          {selectMode && selected.size > 0 && (
            <div className="flex items-center justify-between px-4 py-2 bg-(--destructive)/10 border-b border-(--border)">
              <span className="text-xs text-(--destructive) font-medium">
                {selected.size} {i18n.t('notifications.select').toLowerCase()}
              </span>
              <Button
                size="sm"
                onClick={handleDeleteSelected}
                className="text-xs h-7 bg-(--destructive) hover:bg-(--destructive)/90 text-white rounded-xl"
              >
                <Trash2 className="h-3 w-3 mr-1" />
                {i18n.t('notifications.deleteSelected', {
                  count: selected.size
                })}
              </Button>
            </div>
          )}

          {/* List */}
          <div className="overflow-y-auto max-h-85 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-(--border) [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-(--muted-foreground)/40">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <Bell className="h-8 w-8 mx-auto mb-2 text-(--muted-foreground)" />
                <p className="text-sm text-(--muted-foreground)">
                  {i18n.t('notifications.empty')}
                </p>
              </div>
            ) : (
              notifications.map((n) => {
                const cfg = NOTIFICATION_TYPE_CONFIG[n.type];
                const Icon = cfg.icon;
                const isSelected = selected.has(n.id);
                return (
                  <button
                    key={n.id}
                    onClick={() => handleClick(n)}
                    className={`group w-full flex items-start gap-3 p-3 text-left transition-colors border-b border-(--border)/50 hover:bg-(--accent) border-l-2 ${
                      isSelected
                        ? 'bg-(--primary)/5 border-l-(--primary)'
                        : !n.isRead
                          ? 'bg-var(--unread-row-bg) border-l-(--primary)'
                          : 'border-l-transparent'
                    }`}
                  >
                    {selectMode ? (
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 border-2 transition-colors ${
                          isSelected
                            ? 'bg-(--primary) border-(--primary)'
                            : 'border-(--border) bg-(--background)'
                        }`}
                      >
                        {isSelected && <Check className="h-4 w-4 text-white" />}
                      </div>
                    ) : (
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${cfg.bgClass}`}
                      >
                        <Icon className={`h-4 w-4 ${cfg.colorClass}`} />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate text-(--foreground)">
                        {n.title}
                      </p>
                      <p className="text-xs line-clamp-2 text-(--muted-foreground)">
                        {n.body}
                      </p>
                      <p className="text-[11px] mt-0.5 text-(--muted-foreground)">
                        {formatDistanceToNow(new Date(n.createdAt), {
                          addSuffix: true
                        })}
                      </p>
                    </div>

                    {!selectMode && (
                      <div className="flex items-center gap-1 shrink-0 mt-1">
                        {!n.isRead && (
                          <div className="h-2 w-2 rounded-full bg-(--primary) group-hover:hidden" />
                        )}
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={(e) => handleDeleteOne(n.id, e)}
                          onKeyDown={(e) => e.key === 'Enter' && handleDeleteOne(n.id, e as unknown as React.MouseEvent)}
                          className="hidden group-hover:flex items-center justify-center h-6 w-6 rounded-md hover:bg-(--destructive)/10 text-(--muted-foreground) hover:text-(--destructive) transition-colors cursor-pointer"
                          title={i18n.t('notifications.deleteOne')}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </div>
                      </div>
                    )}
                  </button>
                );
              })
            )}
            {hasNextPage && (
              <button
                onClick={() => setCursor(nextCursor)}
                disabled={isFetching}
                className="w-full py-2.5 text-xs font-medium text-(--primary) hover:bg-(--muted-foreground)/10 transition-colors disabled:opacity-50"
              >
                {isFetching ? i18n.t('common.loading') : i18n.t('notifications.loadMore')}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

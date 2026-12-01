import { CustomColumn } from '@shared/components/ui/datatable/index';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import i18n from '@i18n/index';
import type { CustomNotificationNode } from '../types';
import { formatDate, formatDateTime } from '@shared/helpers/format-date-helper';
import { Image } from '@shared/components/ui/image';
import fallback from '@assets/fallback.svg';

export const customNotificationColumns: CustomColumn<CustomNotificationNode>[] =
  [
    {
      key: 'title',
      title: i18n.t('customNotifications.title'),
      className: 'w-[220px]',
      render: (row) => (
        <div className="flex flex-row gap-4">
          <Image
            src={row.imageUrl}
            fallbackSrc={fallback}
            alt={getLocalizedText({
              text: row.titleI18n,
              language: i18n.language
            })}
            className="h-10 w-10 rounded-lg object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="min-w-0 flex-1">
            <div className="font-semibold text-(--foreground) text-sm truncate">
              {getLocalizedText({
                text: row.titleI18n,
                language: i18n.language
              })}
            </div>
            <div className="text-xs text-(--muted-foreground) truncate max-w-70">
              {getLocalizedText({
                text: row.bodyI18n,
                language: i18n.language
              })}
            </div>
          </div>
        </div>
      )
    },
    {
      key: 'status',
      title: i18n.t('common.status'),
      type: 'CustomNotifStatusBadge',
      className: 'w-[140px]'
    },

    {
      key: 'scheduledAt',
      title: i18n.t('customNotifications.scheduledAt'),
      className: 'w-[160px]',
      render: (row) => (
        <div className="min-w-0">
          <div className="text-xs text-(--foreground) font-medium">
            {formatDate(row.scheduledAt)}
          </div>
          <div className="text-xs text-(--muted-foreground)">
            {new Date(row.scheduledAt).toLocaleString(i18n.language, {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
        </div>
      )
    },
    {
      key: 'sentAt',
      title: i18n.t('customNotifications.sentAt'),
      className: 'w-[160px]',
      render: (row) =>
        row.sentAt ? (
          <div className="text-xs text-(--muted-foreground)">
            {formatDateTime(row.sentAt)}
          </div>
        ) : (
          <span className="text-xs text-(--muted-foreground) italic">
            {i18n.t('customNotifications.notSentYet')}
          </span>
        )
    },
    {
      key: 'pushRecipientCount',
      title: i18n.t('customNotifications.recipients'),
      type: 'CustomNotifRecipients',
      className: 'w-[120px]'
    },
    {
      key: 'actions',
      title: i18n.t('common.actions'),
      type: 'CustomNotifActions',
      className: 'w-[100px]'
    }
  ];

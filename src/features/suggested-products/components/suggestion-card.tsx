import { useTranslation } from 'react-i18next';
<<<<<<< HEAD
import { Building2 } from 'lucide-react';
import { formatDate } from '@shared/helpers/format-date-helper';
import type { SuggestedProductNode } from '../types';
=======
import { Building2, CheckCircle2, Eye } from 'lucide-react';
import { formatDate } from '@shared/helpers/format-date-helper';
import { Badge } from '@shared/components/ui/badge';
import { Switch } from '@shared/components/ui/switch';
import {
  showErrorNotification,
  showSuccessNotification
} from '@shared/helpers/show-notification.helper';
import type { SuggestedProductNode } from '../types';
import { useUpdateSuggestedProductStatus } from '../api/update-suggested-product-status';
>>>>>>> main

type SuggestionCardProps = {
  suggestion: SuggestedProductNode;
};

export function SuggestionCard({ suggestion }: SuggestionCardProps) {
  const { i18n } = useTranslation();
<<<<<<< HEAD
=======
  const { mutate: updateStatus, isPending } = useUpdateSuggestedProductStatus({
    mutationConfig: {
      onSuccess: () =>
        showSuccessNotification(i18n.t('suggestedProducts.statusUpdated')),
      onError: () =>
        showErrorNotification(i18n.t('suggestedProducts.statusUpdateFailed'))
    }
  });

  const handleReadChange = (isRead: boolean) => {
    updateStatus({ suggestionId: suggestion.id, body: { isRead } });
  };

  const handleDoneChange = (isDone: boolean) => {
    updateStatus({ suggestionId: suggestion.id, body: { isDone } });
  };
>>>>>>> main

  return (
    <div className="glass-card relative overflow-hidden flex flex-col h-full">
      <div className="absolute top-0 left-0 right-0 h-0.75 gradient-primary" />

      <div className="p-4 flex flex-col gap-3 flex-1">
        {/* Header — brand name */}
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 mt-1">
              <Building2 className="h-3 w-3 shrink-0 text-(--muted-foreground)" />
              <span className="font-bold text-[15px] text-(--foreground) leading-tight truncate m-0">
                {suggestion.brand}
              </span>
            </div>
          </div>
<<<<<<< HEAD
=======
          <div className="flex flex-wrap justify-end gap-1.5">
            <Badge
              variant="outline"
              className={
                suggestion.isRead
                  ? 'border-(--primary)/30 bg-(--primary)/10 text-(--primary)'
                  : 'border-(--border) text-(--muted-foreground)'
              }
            >
              {suggestion.isRead
                ? i18n.t('suggestedProducts.read')
                : i18n.t('suggestedProducts.unread')}
            </Badge>
            <Badge
              variant="outline"
              className={
                suggestion.isDone
                  ? 'border-(--success)/30 bg-(--success)/10 text-(--success)'
                  : 'border-(--border) text-(--muted-foreground)'
              }
            >
              {suggestion.isDone
                ? i18n.t('suggestedProducts.done')
                : i18n.t('suggestedProducts.open')}
            </Badge>
          </div>
>>>>>>> main
        </div>

        {/* Description */}
        <div className="rounded-lg px-3 py-2.5 bg-(--muted)">
          <p className="text-[12px] text-(--foreground) italic leading-relaxed line-clamp-3 m-0">
            "{suggestion.description}"
          </p>
        </div>

        <div className="h-px bg-(--border)" />

<<<<<<< HEAD
=======
        <div className="grid grid-cols-2 gap-2">
          <label className="flex items-center justify-between gap-2 rounded-md border border-(--border) bg-(--background)/40 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-(--foreground)">
              <Eye className="h-3.5 w-3.5 text-(--muted-foreground)" />
              {i18n.t('suggestedProducts.read')}
            </span>
            <Switch
              checked={suggestion.isRead}
              disabled={isPending}
              onCheckedChange={handleReadChange}
              aria-label={i18n.t('suggestedProducts.read')}
              className="scale-75"
            />
          </label>
          <label className="flex items-center justify-between gap-2 rounded-md border border-(--border) bg-(--background)/40 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-(--foreground)">
              <CheckCircle2 className="h-3.5 w-3.5 text-(--muted-foreground)" />
              {i18n.t('suggestedProducts.done')}
            </span>
            <Switch
              checked={suggestion.isDone}
              disabled={isPending}
              onCheckedChange={handleDoneChange}
              aria-label={i18n.t('suggestedProducts.done')}
              className="scale-75"
            />
          </label>
        </div>

>>>>>>> main
        {/* Customer info */}
        <div className="flex items-center gap-2.5">
          <div
            className="h-8 w-8 rounded-full shrink-0 flex items-center justify-center text-[11px] font-bold gradient-primary"
            style={{ color: 'var(--primary-foreground)' }}
          >
            {suggestion.customer.username.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[12px] font-semibold text-(--foreground) truncate block">
              @{suggestion.customer.username}
            </span>
            <p className="text-[11px] text-(--muted-foreground) truncate m-0">
              {suggestion.customer.shopName ??
                suggestion.customer.phoneNumber ??
                ''}
            </p>
          </div>
          <span className="text-[10px] text-(--muted-foreground) shrink-0">
            {formatDate(suggestion.createdAt, 'dd MMM yyyy', i18n.language)}
          </span>
        </div>
      </div>
    </div>
  );
}

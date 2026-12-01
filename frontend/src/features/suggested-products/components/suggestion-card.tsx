import { useTranslation } from 'react-i18next';
import { Building2 } from 'lucide-react';
import { formatDate } from '@shared/helpers/format-date-helper';
import type { SuggestedProductNode } from '../types';

type SuggestionCardProps = {
  suggestion: SuggestedProductNode;
};

export function SuggestionCard({ suggestion }: SuggestionCardProps) {
  const { i18n } = useTranslation();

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
        </div>

        {/* Description */}
        <div className="rounded-lg px-3 py-2.5 bg-(--muted)">
          <p className="text-[12px] text-(--foreground) italic leading-relaxed line-clamp-3 m-0">
            "{suggestion.description}"
          </p>
        </div>

        <div className="h-px bg-(--border)" />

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

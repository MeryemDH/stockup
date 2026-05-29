/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Package,
  Calendar,
  Pencil,
  Trash2,
  Star,
  Sparkles
} from 'lucide-react';
import { formatDate } from '@shared/helpers/format-date-helper';
import { Button } from '@shared/components/ui';
import { CategoryNode } from '../types';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import fallback from '@assets/fallback.svg';

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */

type CategoryCardProps = {
  onDelete: (category: CategoryNode) => void;
  onEdit: (category: CategoryNode) => void;
  category: CategoryNode;
};

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */

export function CategoryCard({
  category,
  onEdit,
  onDelete
}: CategoryCardProps) {
  const { i18n } = useTranslation();
  const [isHovered, setIsHovered] = useState(false);
  /******************************** RENDERING ******************************* */
  return (
    <div
      role="button"
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onEdit(category)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onEdit(category);
        }
      }}
      className="rounded-2xl border border-border overflow-hidden flex flex-col transition-all cursor-pointer"
      style={{
        background: 'var(--card)',
        transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
        boxShadow: isHovered
          ? '0 8px 32px rgba(0,0,0,0.25)'
          : '0 2px 8px rgba(0,0,0,0.12)'
      }}
    >
      <div className="h-1 gradient-primary" />

      <div className="p-4 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between">
          <div className="h-9 w-9 rounded-xl flex items-center justify-center bg-(--badge-active-bg)">
            <img
              src={category.iconUrl || ''}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = fallback;
              }}
              alt={getLocalizedText({
                text: category?.categoryDisplayName,
                language: i18n.language
              })}
              className="w-9 h-9 rounded-lg text-(--primary) object-cover"
            />
          </div>
          <Button
            type="button"
            className="rounded-full border px-2.5 py-0.5 text-[11px] font-bold transition-all hover:brightness-110 cursor-pointer"
            style={{
              background: category.isActive
                ? 'var(--badge-active-bg)'
                : 'var(--badge-inactive-bg)',
              borderColor: category.isActive
                ? 'var(--badge-active-border)'
                : 'var(--badge-inactive-border)',
              color: category.isActive
                ? 'var(--primary)'
                : 'var(--muted-foreground)'
            }}
          >
            {category.isActive
              ? i18n.t('filters.active')
              : i18n.t('filters.inactive')}
          </Button>
        </div>
        <div className="flex-1 min-h-0">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-(--foreground) truncate">
              {getLocalizedText({
                text: category?.categoryDisplayName,
                language: i18n.language
              })}
            </h3>
            <Star
              className={`h-3 w-3 shrink-0 ${
                category?.isPopular
                  ? 'text-(--primary) fill-(--primary)'
                  : 'text-(--muted-foreground)'
              }`}
            />
            <Sparkles
              className={`h-3 w-3 shrink-0 ${
                category?.isNew
                  ? 'text-emerald-500 fill-emerald-500'
                  : 'text-(--muted-foreground)'
              }`}
            />
          </div>
          <p className="text-xs text-(--muted-foreground) mt-1 line-clamp-2">
            {getLocalizedText({
              text: category?.description,
              language: i18n.language
            }) ?? (
              <span className="italic">
                {i18n.t('categories.noDescription')}
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center justify-between text-xs text-(--muted-foreground) pb-2 border-b pt-2 border-t">
          <div className="flex items-center gap-1.5">
            <Package className="h-3 w-3 text-(--primary) " />
            <span>
              {category.productsCount ?? 0} {i18n.t('categories.products')}
            </span>
          </div>
          {category.createdAt && (
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3 w-3 text-(--primary) " />
              <span>{formatDate(category.createdAt)}</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(category);
            }}
            className="flex-1 flex items-center bg-(--accent) border-(--border) text-(--foreground) justify-center gap-1.5 rounded-xl border py-1.5 text-xs font-semibold transition-all hover:border-(--primary) hover:text-(--primary) hover:bg-(--unread-row-bg) cursor-pointer"
          >
            <Pencil className="h-3 w-3" /> {i18n.t('forms.edit')}
          </Button>
          <Button
            variant="destructive"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(category);
            }}
            className="flex items-center justify-center border-(--border) text-(--muted-foreground) rounded-xl border p-1.5 transition-all hover:border-(--destructive) hover:text-(--destructive) hover:bg-(--destructive-subtle) cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5 " />
          </Button>
        </div>
      </div>
    </div>
  );
}

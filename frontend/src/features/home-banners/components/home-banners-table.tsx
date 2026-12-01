import { useTranslation } from 'react-i18next';
import { Edit2, Trash2 } from 'lucide-react';
import { DataTable, type CustomColumn } from '@shared/components/ui/datatable';
import { Button } from '@shared/components/ui/button';
import { Image } from '@shared/components/ui/image';
import fallback from '@assets/fallback.svg';
import type { HomeBannerNode } from '../types';

type Props = {
  data: HomeBannerNode[];
  selectedRecords: HomeBannerNode[];
  onSelectedRecordsChange: (records: HomeBannerNode[]) => void;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
};

export function HomeBannersTable({
  data,
  selectedRecords,
  onSelectedRecordsChange,
  onEdit,
  onDelete
}: Props) {
  const { i18n } = useTranslation();

  const columns: CustomColumn<HomeBannerNode>[] = [
    {
      key: 'banner',
      title: i18n.t('homeBanners.banner'),
      className: 'min-w-[260px]',
      render: (row) => (
        <div className="flex items-center gap-4">
          <Image
            src={row.imageUrl}
            fallbackSrc={fallback}
            alt={row.title}
            className="h-14 w-28 rounded-lg object-cover"
            loading="lazy"
            decoding="async"
          />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-(--foreground) truncate">
              {row.title}
            </div>
            <div className="text-xs text-(--muted-foreground) truncate">
              {row.imagePublicId ?? row.imageUrl}
            </div>
          </div>
        </div>
      )
    },
    {
      key: 'status',
      title: i18n.t('common.status'),
      className: 'w-[120px]',
      render: (row) => (
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
            row.isActive
              ? 'bg-(--success)/10 text-(--success)'
              : 'bg-(--muted) text-(--muted-foreground)'
          }`}
        >
          {i18n.t(row.isActive ? 'common.active' : 'common.inactive')}
        </span>
      )
    },
    {
      key: 'displayOrder',
      title: i18n.t('homeBanners.displayOrder'),
      className: 'w-[120px]',
      render: (row) => (
        <span className="text-sm font-semibold text-(--foreground)">
          {row.displayOrder}
        </span>
      )
    },
    {
      key: 'window',
      title: i18n.t('homeBanners.schedule'),
      className: 'w-[220px]',
      render: (row) => (
        <div className="text-xs text-(--muted-foreground)">
          <div>
            {row.startAt
              ? new Date(row.startAt).toLocaleDateString(i18n.language)
              : i18n.t('homeBanners.noStart')}
          </div>
          <div>
            {row.endAt
              ? new Date(row.endAt).toLocaleDateString(i18n.language)
              : i18n.t('homeBanners.noEnd')}
          </div>
        </div>
      )
    },
    {
      key: 'target',
      title: i18n.t('homeBanners.target'),
      className: 'w-[180px]',
      render: (row) => (
        <div className="text-xs text-(--muted-foreground)">
          <div className="font-semibold text-(--foreground)">
            {i18n.t(`homeBanners.targets.${row.targetType}`)}
          </div>
          <div className="truncate">{row.targetValue ?? '...'}</div>
        </div>
      )
    },
    {
      key: 'actions',
      title: i18n.t('common.actions'),
      className: 'w-[110px]',
      render: (row) => (
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={(event) => {
              event.stopPropagation();
              onEdit(row.id);
            }}
            aria-label={i18n.t('common.edit')}
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={(event) => {
              event.stopPropagation();
              onDelete(row.id);
            }}
            aria-label={i18n.t('common.delete')}
          >
            <Trash2 className="h-4 w-4 text-(--destructive)" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <DataTable
      key={i18n.language}
      columns={columns}
      data={data}
      selectedRecords={selectedRecords}
      onSelectedRecordsChange={onSelectedRecordsChange}
      containerStyle={{ height: 'calc(100vh - 360px)' }}
      viewportHeightOffset={300}
    />
  );
}

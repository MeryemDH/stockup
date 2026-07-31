import { CopyPlus, Eye, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { CustomNotificationStatus } from '@shared/types/enum';
import i18n from '@i18n/index';

type Props = {
  id: string;
  status: CustomNotificationStatus;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onRepeat?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export function CellCustomNotifActions({
  id,
  status,
  onView,
  onEdit,
  onRepeat,
  onDelete
}: Props) {
  const canEdit = status === CustomNotificationStatus.SCHEDULED;
  const canView = status === CustomNotificationStatus.SENT;
  return (
    <div className="flex items-center gap-1">
      {canView && onView && (
        <Button
          size="icon"
          className="h-7 w-7 inline-flex items-center justify-center rounded-xl border border-border transition-colors text-(--muted-foreground) hover:text-(--primary) hover:border-(--primary)"
          title={i18n.t('common.view')}
          onClick={(e) => {
            e.stopPropagation();
            onView(id);
          }}
        >
          <Eye className="h-4 w-4" />
        </Button>
      )}
      {canEdit && onEdit && (
        <Button
          size="icon"
          className="h-7 w-7 inline-flex items-center justify-center rounded-xl border border-border transition-colors text-(--muted-foreground) hover:text-(--primary) hover:border-(--primary)"
          title={i18n.t('common.edit')}
          onClick={(e) => {
            e.stopPropagation();
            onEdit(id);
          }}
        >
          <Pencil className="h-4 w-4" />
        </Button>
      )}
      {onRepeat && (
        <Button
          size="icon"
          className="h-7 w-7 inline-flex items-center justify-center rounded-xl border border-border transition-colors text-(--muted-foreground) hover:text-(--primary) hover:border-(--primary)"
          title={i18n.t('customNotifications.repeat')}
          onClick={(e) => {
            e.stopPropagation();
            onRepeat(id);
          }}
        >
          <CopyPlus className="h-4 w-4" />
        </Button>
      )}
      {onDelete && (
        <Button
          size="icon"
          className="h-7 w-7 inline-flex items-center justify-center rounded-xl border border-border text-(--muted-foreground) transition-colors hover:text-(--destructive) hover:border-(--destructive) hover:bg-destructive/10"
          title={i18n.t('common.delete')}
          onClick={(e) => {
            e.stopPropagation();
            onDelete(id);
          }}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}

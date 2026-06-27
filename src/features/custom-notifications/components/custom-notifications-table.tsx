import { useTranslation } from 'react-i18next';
import { DataTable } from '@shared/components/ui/datatable/index';
import { customNotificationColumns } from '../columns/custom-notifications.columns';
import type { CustomNotificationNode } from '../types';

type Props = {
  data: CustomNotificationNode[];
  selectedRecords: CustomNotificationNode[];
  onSelectedRecordsChange: (records: CustomNotificationNode[]) => void;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onRepeat?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export function CustomNotificationsTable({
  data,
  selectedRecords,
  onSelectedRecordsChange,
  onView,
  onEdit,
  onRepeat,
  onDelete
}: Props) {
  const { i18n } = useTranslation();

  return (
    <DataTable
      key={i18n.language}
      columns={customNotificationColumns}
      data={data}
      selectedRecords={selectedRecords}
      onSelectedRecordsChange={onSelectedRecordsChange}
      containerStyle={{ height: 'calc(100vh - 400px)' }}
      viewportHeightOffset={300}
      onView={onView}
      onEdit={onEdit}
      onRepeat={onRepeat}
      onDelete={onDelete}
    />
  );
}

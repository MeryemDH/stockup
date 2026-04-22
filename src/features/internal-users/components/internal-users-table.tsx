/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { DataTable } from '@shared/components/ui/datatable/index';
import { adminUsersColumns } from '../columns/admin-users.columns.tsx';
import { AdminUserNode } from '../types/index.ts';
import { useTranslation } from 'react-i18next';

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */
type AdminUsersTableProps = {
  data: AdminUserNode[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onRowClick?: (user: AdminUserNode) => void;
  selectedRecords?: AdminUserNode[];
  onSelectedRecordsChange?: (selected: AdminUserNode[]) => void;
};

/* -------------------------------------------------------------------------- */
/*                               Component                                   */
/* -------------------------------------------------------------------------- */
export function AdminUsersTable({
  data,
  onEdit,
  onDelete,
  onRowClick,
  selectedRecords,
  onSelectedRecordsChange
}: AdminUsersTableProps) {
  const { i18n } = useTranslation();

  return (
    /******************************* RENDERING ********************************/
    <DataTable
      key={i18n.language}
      columns={adminUsersColumns}
      data={data}
      containerStyle={{ height: 'calc(100vh - 300px)' }}
      viewportHeightOffset={300}
      onEdit={onEdit}
      onDelete={onDelete}
      onRowClick={onRowClick}
      selectedRecords={selectedRecords}
      onSelectedRecordsChange={onSelectedRecordsChange}
    />
  );
}

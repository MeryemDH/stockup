/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { DataTable } from '@shared/components/ui/datatable/index';
import { useTranslation } from 'react-i18next';
import { CustomerNode } from '../types';
import { customersColumns } from '../columns/customers.columns';

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */
type CustomersTableProps = {
  data: CustomerNode[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onRowClick?: (user: CustomerNode) => void;
  selectedRecords?: CustomerNode[];
  onSelectedRecordsChange?: (selected: CustomerNode[]) => void;
};

/* -------------------------------------------------------------------------- */
/*                               Component                                   */
/* -------------------------------------------------------------------------- */
export function CustomersTable({
  data,
  onEdit,
  onRowClick,
}: CustomersTableProps) {
  const { i18n } = useTranslation();

  return (
    /******************************* RENDERING ********************************/
    <DataTable
      key={i18n.language}
      columns={customersColumns}
      data={data}
      containerStyle={{ height: 'calc(100vh - 290px)' }}
      viewportHeightOffset={300}
      onEdit={onEdit}
      onRowClick={onRowClick}
    />
  );
}

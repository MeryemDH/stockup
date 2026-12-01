/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { DataTable } from '@shared/components/ui/datatable/index';
import { useTranslation } from 'react-i18next';
import { OrderNode } from '../types';
import { ordersColumns } from '../columns/orders.columns';

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */
type OrdersTableProps = {
  data: OrderNode[];
  onEdit?: (id: string) => void;
  onRowClick?: (order: OrderNode) => void;
};

/* -------------------------------------------------------------------------- */
/*                               Component                                   */
/* -------------------------------------------------------------------------- */
export function OrdersTable({ data, onEdit, onRowClick }: OrdersTableProps) {
  const { i18n } = useTranslation();

  return (
    <DataTable
      key={i18n.language}
      columns={ordersColumns}
      data={data}
      containerStyle={{ height: 'calc(100vh - 400px)' }}
      viewportHeightOffset={300}
      onEdit={onEdit}
      onRowClick={onRowClick}
    />
  );
}

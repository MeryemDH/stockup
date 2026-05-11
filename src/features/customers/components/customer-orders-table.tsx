/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { DataTable } from '@shared/components/ui/datatable/index';
import { useTranslation } from 'react-i18next';
import {
  customerOrderColumns,
} from '../columns/customer-order.columns';
import { ShoppingBag } from 'lucide-react';
import { CustomerOrderSummaryNode } from '../types';

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */
type CustomersOrdersTableProps = {
  data: CustomerOrderSummaryNode[];
  onEdit?: (id: string) => void;
  onRowClick?: (user: CustomerOrderSummaryNode) => void;
};

/* -------------------------------------------------------------------------- */
/*                               Component                                   */
/* -------------------------------------------------------------------------- */
export function CustomersOrdersTable({
  data,
  onEdit,
  onRowClick
}: CustomersOrdersTableProps) {
  const { i18n } = useTranslation();

  return (
    /******************************* RENDERING ********************************/
    <DataTable
      key={i18n.language}
      columns={customerOrderColumns}
      data={data}
      emptyState={
        <div className="flex flex-col items-center gap-2 py-10">
          <ShoppingBag className="h-10 w-10 text-(--muted-foreground)" />
          <p className="text-sm text-(--muted-foreground)">
            {i18n.t('customers.noOrders')}
          </p>
        </div>
      }
      containerStyle={{ height: '100%' }}
      viewportHeightOffset={0}
      onEdit={onEdit}
      onRowClick={onRowClick}
    />
  );
}

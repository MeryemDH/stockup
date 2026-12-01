/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { DataTable } from '@shared/components/ui/datatable/index';
import { useTranslation } from 'react-i18next';
import { DiscountNode } from '../types';
import { discountColumns } from '../columns/discounts-columns';

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */
type DiscountsTableProps = {
  data: DiscountNode[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  onRowClick?: (discount: DiscountNode) => void;
  selectedRecords?: DiscountNode[];
  onSelectedRecordsChange?: (selected: DiscountNode[]) => void;
};

/* -------------------------------------------------------------------------- */
/*                               Component                                   */
/* -------------------------------------------------------------------------- */
export function DiscountsTable({
  data,
  onEdit,
  onDelete,
  onRowClick,
  selectedRecords,
  onSelectedRecordsChange
}: DiscountsTableProps) {
  const { i18n } = useTranslation();

  return (
    /******************************* RENDERING ********************************/
    <DataTable
      key={i18n.language}
      columns={discountColumns}
      data={data}
      containerStyle={{ height: 'calc(100vh - 400px)' }}
      viewportHeightOffset={300}
      onEdit={onEdit}
      onDelete={onDelete}
      onRowClick={onRowClick}
      selectedRecords={selectedRecords}
      onSelectedRecordsChange={onSelectedRecordsChange}
    />
  );
}

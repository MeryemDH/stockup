/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { DataTable } from '@shared/components/ui/datatable/index';
import { productColumns } from '../columns/product.columns';
import { ProductNode } from '../types';


/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */
type ProductTableProps = {
  data: ProductNode[];
  selectedRecords: ProductNode[];
  onSelectedRecordsChange: (records: ProductNode[]) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

/* -------------------------------------------------------------------------- */
/*                               Component                                   */
/* -------------------------------------------------------------------------- */
export function ProductsTable({
  data,
  selectedRecords,
  onSelectedRecordsChange,
  onEdit,
  onDelete
}: ProductTableProps) {
  return (
 /******************************* RENDERING ******************************* */   
    <DataTable
      columns={productColumns}
      data={data}
      selectedRecords={selectedRecords}
      onSelectedRecordsChange={onSelectedRecordsChange}
      containerStyle={{ height: 'calc(100vh - 385px)' }}
      viewportHeightOffset={300}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}

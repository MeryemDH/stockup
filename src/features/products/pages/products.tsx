/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Download } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { PageHeader } from '@shared/components/ui/page-header';
import { FilterBar } from '@shared/components/ui/filter-bar';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { Loader } from '@shared/components/ui/loader';
import { ProductsTable } from '../components/product-table';
import { ProductsGrid } from '../components/product-grid';
import { ViewToggle } from '../../../shared/components/ui/view-toggle';
import { useFilters } from '@shared/hooks/use-filters';
import { useGetProducts } from '../api/get-products';
import { useProductsFilterConfigs } from '../constants/filter-configs';
import { PAGE_SIZES } from '@shared/constants/page-sizes';
import type { ProductNode } from '../types';
import type { StockStatus } from '@shared/types/enum';
import { DeleteBar } from '@shared/components/ui/delete-bar';
import { EmptyState } from '@shared/components/ui/empty-state';
import { ProductDrawer } from '../components/product-drawer';
import { useStore } from '@shared/store';
import { DeleteModal } from '@shared/components/ui/delete-model';
import { useDeleteProductsMutation } from '../api/delete-products';
import {
  showErrorNotification,
  showSuccessNotification
} from '@shared/helpers/show-notification.helper';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { INITIAL_PAGE } from '@features/categories/pages/categories';
import { exportAllProductsCsv } from '../../../shared/helpers/products-csv-export.helper';

/* -------------------------------------------------------------------------- */
/*                                Constants                                  */
/* -------------------------------------------------------------------------- */
const INITIAL_FILTERS = {
  search: '',
  stockStatus: '',
  isActive: '',
  category: ''
};

/* -------------------------------------------------------------------------- */
/*                               Component                                    */
/* -------------------------------------------------------------------------- */
export default function ProductsPage() {
  const { i18n } = useTranslation();
  const { filters, setFilter, resetFilters, activeCount } =
    useFilters(INITIAL_FILTERS);
  const [page, setPage] = useState(INITIAL_PAGE);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [selectedProducts, setSelectedProducts] = useState<ProductNode[]>([]);
  const [editingProduct, setEditingProduct] = useState<ProductNode | null>(
    null
  );
  const [deletingProduct, setDeletingProduct] = useState<ProductNode | null>(
    null
  );
  const [isExporting, setIsExporting] = useState(false);

  const { drawer, openDrawer, modal, openModal, closeModal } = useStore();

  const isProductDrawerOpen = drawer?.startsWith('productDrawer') ?? false;
  const isDeleteModalOpen =
    modal === 'deleteProducts' || modal?.startsWith('deleteProduct-');

/******************************HOOKS*********************************** */
  useEffect(() => {
    setSelectedProducts([]);
    setPage(INITIAL_PAGE);
  }, [filters]);

  useEffect(() => {
    if (!isProductDrawerOpen) setEditingProduct(null);
  }, [isProductDrawerOpen]);

  const { data: products, isPending } = useGetProducts({
    queryParamsInput: {
      page,
      limit: pageSize,
      ...(filters.search && { search: String(filters.search) }),
      ...(filters.stockStatus && {
        stockStatus: filters.stockStatus as StockStatus
      }),
      ...(filters.isActive && { isActive: filters.isActive === 'true' }),
      ...(filters.category && { category: String(filters.category) })
    }
  });

  const records = products?.data.nodes ?? [];
  const totalRecords = products?.data.pageInfo?.totalCount ?? 0;

  const handleExportCsv = async () => {
    if (isExporting) return;

    setIsExporting(true);
    try {
      await exportAllProductsCsv({
        filters,
        language: i18n.language
      });
    } catch (err) {
      showErrorNotification(
        err instanceof Error ? err.message : i18n.t('errors.genericError')
      );
    } finally {
      setIsExporting(false);
    }
  };

  const { mutate: deleteProducts, isPending: isPendingDelete } =
    useDeleteProductsMutation({
      mutationConfig: {
        onSuccess: () => {
          closeModal();
          setDeletingProduct(null);
          setSelectedProducts([]);
          showSuccessNotification(i18n.t('forms.success.deleted'));
        }
      }
    });


/******************************** HANDLERS ********************************** */    
  const handleCreate = () => {
    setEditingProduct(null);
    openDrawer('productDrawer-new');
  };

  const handleEdit = (id: string) => {
    const node = records.find((p) => p.id === id);
    if (!node) return;
    setEditingProduct(node);
    openDrawer(`productDrawer-${id}`);
  };

  const handleDelete = (id: string) => {
    setDeletingProduct(records.find((p) => p.id === id) ?? null);
    openModal(`deleteProduct-${id}`);
  };

  const handleBulkDelete = () => {
    if (selectedProducts.length === 0) return;
    setDeletingProduct(null);
    openModal('deleteProducts');
  };

  const handleCloseDelete = () => {
    closeModal();
    setDeletingProduct(null);
  };

  const handleConfirmDelete = () => {
    const productIds = deletingProduct
      ? [deletingProduct.id]
      : selectedProducts.map((p) => p.id);
    if (productIds.length === 0) return;
    deleteProducts({ body: { productIds } });
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(INITIAL_PAGE);
  };

// Localized product name for delete modal
  const deletingProductName = deletingProduct
    ? (getLocalizedText({
        text: deletingProduct.productDisplayName,
        language: i18n.language
      }) ?? '')
    : undefined;
/****************************** RENDERING ********************************** */
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title={i18n.t('products.title')}
        actions={
          <>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full hover:brightness-110"
              onClick={handleExportCsv}
              disabled={isExporting}
            >
              <Download className="h-4 w-4 mr-2" />
              {i18n.t('common.export')}
            </Button>
            <Button
              size="lg"
              className="gradient-primary text-white rounded-full shadow-amber hover:brightness-110"
              onClick={handleCreate}
            >
              <Plus className="h-4 w-4 mr-2" />
              {i18n.t('products.createProduct')}
            </Button>
          </>
        }
      />

      <div className="glass-card overflow-hidden">
        <FilterBar
          filters={useProductsFilterConfigs()}
          values={filters}
          onChange={(k, v) => setFilter(k as keyof typeof INITIAL_FILTERS, v)}
          onReset={resetFilters}
          activeCount={activeCount}
        />

        <div className="px-4 py-2 flex justify-end">
          <ViewToggle value={viewMode} onChange={setViewMode} />
        </div>

        <AnimatePresence>
          {selectedProducts.length > 0 && (
            <DeleteBar
              count={selectedProducts.length}
              onDeselect={() => setSelectedProducts([])}
              onDelete={handleBulkDelete}
            />
          )}
        </AnimatePresence>

        {isPending ? (
          <Loader />
        ) : records.length === 0 ? (
          <EmptyState hasFilters={activeCount > 0} onReset={resetFilters} />
        ) : (
          <>
            {viewMode === 'table' ? (
              <ProductsTable
                data={records}
                selectedRecords={selectedProducts}
                onSelectedRecordsChange={setSelectedProducts}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ) : (
              <ProductsGrid
                data={records}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
            <PaginationBar
              page={page}
              pageSize={pageSize}
              pageSizes={PAGE_SIZES}
              totalRecords={totalRecords}
              onPageChange={setPage}
              onPageSizeChange={handlePageSizeChange}
            />
          </>
        )}

        <ProductDrawer product={editingProduct} />

        <DeleteModal
          open={!!isDeleteModalOpen}
          onClose={handleCloseDelete}
          onConfirm={handleConfirmDelete}
          isDeleting={isPendingDelete}
          title={i18n.t('forms.deleteConfirmTitle')}
          description={
            deletingProduct
              ? i18n.t('products.deleteDescription', {
                  defaultValue:
                    'Le produit {name} sera définitivement supprimé.'
                })
              : i18n.t('products.deleteSelectedDescription', {
                  defaultValue:
                    'Les produits sélectionnés seront définitivement supprimés.'
                })
          }
          itemName={deletingProductName}
          warning={
            deletingProduct != null && (deletingProduct.stock ?? 0) > 0
              ? {
                  message: i18n.t('products.stockWarning', {
                    count: deletingProduct.stock,
                    defaultValue:
                      'Attention: ce produit a encore {count} en stock.'
                  })
                }
              : undefined
          }
        />
      </div>
    </motion.div>
  );
}

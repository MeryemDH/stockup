/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Download,
  Package,
  PackageCheck,
  PackageX,
  AlertTriangle
} from 'lucide-react';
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
import { useGetProductsStats } from '../api/get-products-stats';
import { useProductsFilterConfigs } from '../constants/filter-configs';
import { INITIAL_PAGE, PAGE_SIZES } from '@shared/constants/page-sizes';
import type { ProductNode } from '../types';
import { StockStatus } from '@shared/types/enum';
import { DeleteBar } from '@shared/components/ui/delete-bar';
import { EmptyState } from '@shared/components/ui/empty-state';
import { ProductDrawer } from '../components/product-drawer';
import { useStore } from '@shared/store';
import { DeleteModal } from '@shared/components/ui/delete-model';
import { useDeleteProductsMutation } from '../api/delete-products';
import {
  showErrorNotification,
  showSuccessNotification,
  showWarningNotification
} from '@shared/helpers/show-notification.helper';
import { handleApiError } from '@shared/helpers/error-message.helper';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { exportAllProductsCsv } from '../../../shared/helpers/products-csv-export.helper';
import { KpiGrid } from '@shared/components/ui/kpi-card';
import { INITIAL_PRODUCT_FILTERS } from '@shared/constants/initial-filters';

/* -------------------------------------------------------------------------- */
/*                               Component                                    */
/* -------------------------------------------------------------------------- */
export default function ProductsPage() {
  const { i18n } = useTranslation();
  const { filters, setFilter, resetFilters, activeCount } = useFilters(
    INITIAL_PRODUCT_FILTERS
  );
  const [page, setPage] = useState(INITIAL_PAGE);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');
  const [selectedProducts, setSelectedProducts] = useState<ProductNode[]>([]);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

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
    if (!isProductDrawerOpen) setEditingProductId(null);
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

  const { data: productsStats } = useGetProductsStats();

  const records = products?.data.nodes ?? [];
  const totalRecords = products?.data.pageInfo?.totalCount ?? 0;
  const globalTotal = productsStats?.data?.total ?? 0;
  const editingProduct = records.find((p) => p.id === editingProductId) ?? null;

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
        onSuccess: (data) => {
          closeModal();
          setDeletingProduct(null);
          setSelectedProducts([]);
          showSuccessNotification(i18n.t('forms.success.deleted'));
          if (data.data.archivedCount > 0) {
            showWarningNotification(
              i18n.t('products.archivedNotice', {
                count: data.data.archivedCount
              })
            );
          }
        },
        onError: (error) => {
          closeModal();
          handleApiError(error);
        }
      }
    });

  /******************************** HANDLERS ********************************** */
  const handleCreate = () => {
    setEditingProductId(null);
    openDrawer('productDrawer-new');
  };

  const handleEdit = (id: string) => {
    setEditingProductId(id);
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
              className="gradient-primary text-white rounded-full shadow-amber transition-all hover:brightness-110"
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

      <KpiGrid
        cards={[
          {
            label: i18n.t('kpi.total'),
            value: globalTotal,
            icon: Package,
            color: 'purple'
          },
          {
            label: i18n.t('kpi.active'),
            value: productsStats?.data?.active ?? 0,
            icon: PackageCheck,
            color: 'success'
          },
          {
            label: i18n.t('kpi.lowStock'),
            value: productsStats?.data?.lowStock ?? 0,
            icon: AlertTriangle,
            color: 'warning'
          },
          {
            label: i18n.t('kpi.outOfStock'),
            value: productsStats?.data?.outOfStock ?? 0,
            icon: PackageX,
            color: 'destructive'
          }
        ]}
      />

      <div className="glass-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-(--border)">
          <FilterBar
            filters={useProductsFilterConfigs()}
            values={filters}
            onChange={(k, v) =>
              setFilter(k as keyof typeof INITIAL_PRODUCT_FILTERS, v)
            }
            onReset={resetFilters}
            activeCount={activeCount}
            className="flex-1 border-0"
          />
          <div className="pr-4">
            <ViewToggle value={viewMode} onChange={setViewMode} />
          </div>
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
              <>
                <ProductsTable
                  data={records}
                  selectedRecords={selectedProducts}
                  onSelectedRecordsChange={setSelectedProducts}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </>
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
              ? i18n.t('products.deleteDescription')
              : i18n.t('products.deleteSelectedDescription')
          }
          itemName={deletingProductName}
          warning={
            deletingProduct != null && (deletingProduct.stock ?? 0) > 0
              ? {
                  message: i18n.t('products.stockWarning', {
                    count: deletingProduct.stock
                  })
                }
              : undefined
          }
        />
      </div>
    </motion.div>
  );
}

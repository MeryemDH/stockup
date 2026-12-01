/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Plus, Layers, CheckCircle2, Star, Package } from 'lucide-react';
import { PageHeader } from '@shared/components/ui/page-header';
import { Button } from '@shared/components/ui/button';
import { FilterBar } from '@shared/components/ui/filter-bar';
import { EmptyState } from '../../../shared/components/ui/empty-state';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { useFilters } from '@shared/hooks/use-filters';
import { CategoryCardGrid } from '../components/categories-grid';
import { useGetCategories } from '../api/get-categories';
import { INITIAL_PAGE, PAGE_SIZES } from '@shared/constants/page-sizes';
import { useCategoryFilterConfigs } from '../constants/filter-configs';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { CategoryDrawer } from '../components/categories-drawer';
import { CategoryNode } from '../types';
import { useStore } from '@shared/store';
import { DeleteModal } from '@shared/components/ui/delete-model';
import { useDeleteCategoriesMutation } from '../api/delete-categories';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { parseIsActive } from '@shared/helpers/parse-isActive.helper';
import { Loader } from '@shared/components/ui/loader';
import { buildDeleteCategoryMeta } from '@shared/helpers/category-delete.helper';
import { KpiGrid } from '@shared/components/ui/kpi-card';
import { INITIAL_CATEGORY_FILTERS } from '@shared/constants/initial-filters';


/* -------------------------------------------------------------------------- */
/*                               Component                                    */
/* -------------------------------------------------------------------------- */
export default function CategoriesPage() {
  const { i18n } = useTranslation();
  const [page, setPage] = useState(INITIAL_PAGE);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [editingCategory, setEditingCategory] = useState<CategoryNode | null>(
    null
  );
  const [deletingCategory, setDeletingCategory] = useState<CategoryNode | null>(
    null
  );

  const { filters, setFilter, resetFilters, activeCount } =
    useFilters(INITIAL_CATEGORY_FILTERS);
  const {
    drawer,
    openDrawer,
    closeDrawer,
    openModal,
    closeModal,
    isModalOpen
  } = useStore();

  // Get delete modal data (name + blocking info)
  const { name: deletingCategoryName, blockedBy: deleteBlockedBy } =
    buildDeleteCategoryMeta(deletingCategory, i18n.language, i18n.t);

  /*************************************HOOKS*********************************** */
  const { data: categories, isPending: isPendingCategories } = useGetCategories(
    {
      queryParamsInput: {
        page,
        limit: pageSize,
        name: filters.name || undefined,
        isActive: parseIsActive(filters.isActive),
        isPopular: parseIsActive(filters.isPopular)
      }
    }
  );

  const { mutate: deleteCategoryMutate, isPending: isPendingDelete } =
    useDeleteCategoriesMutation({
      mutationConfig: {
        onSuccess: () => {
          closeModal();
          showSuccessNotification(i18n.t('forms.success.deleted'));
          setDeletingCategory(null);
        }
      }
    });

  const records = categories?.data.nodes ?? [];
  const totalRecords = categories?.data.pageInfo?.totalCount ?? 0;
  const filterConfigs = useCategoryFilterConfigs(
    records
      .map((cat) => {
        const label =
          getLocalizedText({
            text: cat.categoryDisplayName,
            language: i18n.language
          }) ?? '';
        return label.trim() ? { label, value: label.trim() } : null;
      })
      .filter(
        (options): options is { label: string; value: string } =>
          options !== null
      )
      .filter(
        (options, idx, arr) =>
          arr.findIndex((o) => o.value === options.value) === idx
      )
      .sort((a, b) => a.label.localeCompare(b.label, i18n.language))
  );

  /***************************************Handlers************************************** */
  const handleFilterChange = (
    key: keyof typeof INITIAL_CATEGORY_FILTERS,
    value: string
  ) => {
    setFilter(key, value);
    setPage(INITIAL_PAGE);
  };

  const handleReset = () => {
    resetFilters();
    setPage(INITIAL_PAGE);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(INITIAL_PAGE);
  };

  const openCreate = () => {
    setEditingCategory(null);
    openDrawer('categoryDrawer-new');
  };

  const openEdit = (cat: CategoryNode) => {
    setEditingCategory(cat);
    openDrawer(`categoryDrawer-${cat.id}`);
  };

  const openDelete = (cat: CategoryNode) => {
    setDeletingCategory(cat);
    openModal(`deleteCategory-${cat.id}`);
  };

  const handleCloseDelete = () => {
    closeModal();
    setDeletingCategory(null);
  };

  const handleConfirmDelete = () => {
    if (!deletingCategory) return;
    deleteCategoryMutate({ body: { categoryIds: [deletingCategory.id] } });
  };
  /******************************** RENDERING ******************************* */
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title={i18n.t('categories.title')}
        actions={
          <Button
            size="lg"
            className="gradient-primary text-white rounded-full shadow-amber transition-all hover:brightness-110"
            onClick={openCreate}
          >
            <Plus className="h-4 w-4 mr-2" />
            {i18n.t('categories.createCategory')}
          </Button>
        }
      />

      <KpiGrid
        cards={[
          { label: i18n.t('kpi.total'), value: totalRecords, icon: Layers, color: 'purple' },
          { label: i18n.t('kpi.active'), value: records.filter((r) => r.isActive).length, icon: CheckCircle2, color: 'success' },
          { label: i18n.t('kpi.popular'), value: records.filter((r) => r.isPopular).length, icon: Star, color: 'warning' },
          { label: i18n.t('kpi.withProducts'), value: records.filter((r) => r.productsCount > 0).length, icon: Package, color: 'info' },
        ]}
      />

      <div className="glass-card overflow-hidden p-4 space-y-4">
        <FilterBar
          filters={filterConfigs}
          values={filters}
          onChange={(k, v) =>
            handleFilterChange(k as keyof typeof INITIAL_CATEGORY_FILTERS, v as string)
          }
          onReset={handleReset}
          activeCount={activeCount}
          totalResults={totalRecords}
        />

        {isPendingCategories ? (
          <Loader />
        ) : (
          <>
            <p className="text-xs text-muted-foreground">
              {totalRecords} {i18n.t('categories.title').toLowerCase()}
            </p>

            {records.length === 0 ? (
              <EmptyState hasFilters={activeCount > 0} onReset={resetFilters} />
            ) : (
              <CategoryCardGrid
                categories={records}
                onEdit={openEdit}
                onDelete={openDelete}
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
      </div>

      <CategoryDrawer
        opened={drawer?.startsWith('categoryDrawer') ?? false}
        onClose={closeDrawer}
        category={editingCategory}
      />

      <DeleteModal
        open={isModalOpen(`deleteCategory-${deletingCategory?.id ?? ''}`)}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        isDeleting={isPendingDelete}
        title={i18n.t('forms.deleteConfirmTitle')}
        description={i18n.t('categories.deleteDescription')}
        itemName={deletingCategoryName}
        blockedBy={deleteBlockedBy}
      />
    </motion.div>
  );
}

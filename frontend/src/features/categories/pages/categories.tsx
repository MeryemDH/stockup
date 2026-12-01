/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Loader2, Plus } from 'lucide-react';
import { PageHeader } from '@shared/components/ui/page-header';
import { Button } from '@shared/components/ui/button';
import { FilterBar } from '@shared/components/ui/filter-bar';
import { CategoryEmptyState } from '../components/categories-empty-state';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { useFilters } from '@shared/hooks/use-filters';
import { CategoryCardGrid } from '../components/categories-grid';
import { useGetCategories } from '../api/get-categories';
import { PAGE_SIZES } from '@shared/constants/page-sizes';
import { useUserFilterConfigs } from '../constants/filter-configs';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { CategoryDrawer } from '../components/categories-drawer';
import { CategoryNode } from '../types';
import { useStore } from '@shared/store';
import { DeleteModal } from '@shared/components/ui/delete-model';
import { useDeleteCategoriesMutation } from '../api/delete-categories';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';

/* -------------------------------------------------------------------------- */
/*                                  Constants                                 */
/* -------------------------------------------------------------------------- */

const INITIAL_FILTERS = { name: '', isActive: '' };
const INITIAL_PAGE = 1;
const INITIAL_PAGE_SIZE = 10;

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

function parseIsActive(value: string): boolean | undefined {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return undefined;
}

/* -------------------------------------------------------------------------- */
/*                                   Component                                */
/* -------------------------------------------------------------------------- */

export default function CategoriesPage() {
  const { i18n } = useTranslation();

  const [page, setPage] = useState(INITIAL_PAGE);
  const [pageSize, setPageSize] = useState(INITIAL_PAGE_SIZE);
  const [editingCat, setEditingCat] = useState<CategoryNode | null>(null);
  const [deletingCat, setDeletingCat] = useState<CategoryNode | null>(null);

  const { filters, setFilter, resetFilters, activeCount } =
    useFilters(INITIAL_FILTERS);
  const {
    drawer,
    openDrawer,
    closeDrawer,
    openModal,
    closeModal,
    isModalOpen
  } = useStore();

  /* --------------------------------- Query -------------------------------- */

  const queryParams = useMemo(
    () => ({
      page,
      limit: pageSize,
      name: filters.name || undefined,
      isActive: parseIsActive(filters.isActive)
    }),
    [page, pageSize, filters.name, filters.isActive]
  );

  const { data: categories, isPending: isPendingCategories } = useGetCategories(
    {
      queryParamsInput: queryParams
    }
  );

  const { mutate: deleteCategoryMutate, isPending: isPendingDelete } =
    useDeleteCategoriesMutation({
      mutationConfig: {
        onSuccess: () => {
          closeModal();
          showSuccessNotification(i18n.t('forms.success.deleted'));
          setDeletingCat(null);
        }
      }
    });

  /* -------------------------------- Memo ------------------------------- */

  const records = useMemo(() => categories?.data.nodes ?? [], [categories]);
  const totalRecords = useMemo(
    () => categories?.data.pageInfo?.totalCount ?? 0,
    [categories]
  );

  const categoryNameOptions = useMemo(() => {
    const uniqueByValue = new Map<string, { label: string; value: string }>();

    for (const category of records) {
      const label =
        getLocalizedText({
          text: category.categoryDisplayName,
          language: i18n.language
        }) ?? '';
      const value = label.trim();
      if (!value || uniqueByValue.has(value)) continue;
      uniqueByValue.set(value, { label: value, value });
    }

    return Array.from(uniqueByValue.values()).sort((a, b) =>
      a.label.localeCompare(b.label, i18n.language)
    );
  }, [records, i18n.language]);

  const filterConfigs = useUserFilterConfigs(categoryNameOptions);

  /* ------------------------------- Callbacks ------------------------------ */

  const resetToFirstPage = useCallback(() => setPage(INITIAL_PAGE), []);

  const handleFilterChange = useCallback(
    (key: keyof typeof INITIAL_FILTERS, value: string) => {
      setFilter(key, value);
      resetToFirstPage();
    },
    [setFilter, resetToFirstPage]
  );

  const handleReset = useCallback(() => {
    resetFilters();
    resetToFirstPage();
  }, [resetFilters, resetToFirstPage]);

  const handlePageSizeChange = useCallback(
    (size: number) => {
      setPageSize(size);
      resetToFirstPage();
    },
    [resetToFirstPage]
  );

  const openCreate = useCallback(() => {
    setEditingCat(null);
    openDrawer('categoryDrawer-new');
  }, [openDrawer]);

  const openEdit = useCallback(
    (cat: CategoryNode) => {
      setEditingCat(cat);
      openDrawer(`categoryDrawer-${cat.id}`);
    },
    [openDrawer]
  );

  const openDelete = useCallback(
    (cat: CategoryNode) => {
      setDeletingCat(cat);
      openModal(`deleteCategory-${cat.id}`);
    },
    [openModal]
  );

  const handleCloseDelete = useCallback(() => {
    closeModal();
    setDeletingCat(null);
  }, [closeModal]);

  const handleConfirmDelete = useCallback(() => {
    if (!deletingCat) return;
    deleteCategoryMutate({ body: { categoryIds: [deletingCat.id] } });
  }, [deletingCat, deleteCategoryMutate]);

  /* -------------------------------- Render -------------------------------- */

  const deletingCatName = deletingCat
    ? (getLocalizedText({
        text: deletingCat.categoryDisplayName,
        language: i18n.language
      }) ?? deletingCat.categoryDisplayName)
    : undefined;

  const deleteBlockedBy =
    (deletingCat?.productsCount ?? 0) > 0
      ? {
          count: deletingCat!.productsCount!,
          label: i18n.t('categories.linkedProducts'),
          hint: i18n.t('categories.moveFirst')
        }
      : undefined;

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

      <div className="glass-card overflow-hidden p-4 space-y-4">
        <FilterBar
          filters={filterConfigs}
          values={filters}
          onChange={(k, v) =>
            handleFilterChange(k as keyof typeof INITIAL_FILTERS, v as string)
          }
          onReset={handleReset}
          activeCount={activeCount}
          totalResults={totalRecords}
        />

        {isPendingCategories ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            <span className="ml-2 text-sm text-muted-foreground">
              {i18n.t('errors.loading')}
            </span>
          </div>
        ) : (
          <>
            <p className="text-xs text-muted-foreground">
              {totalRecords} {i18n.t('categories.title').toLowerCase()}
            </p>

            {records.length === 0 ? (
              <CategoryEmptyState
                hasFilters={activeCount > 0}
                onReset={resetFilters}
              />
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
        opened={!!drawer}
        onClose={closeDrawer}
        category={editingCat}
      />

      <DeleteModal
        open={isModalOpen(`deleteCategory-${deletingCat?.id ?? ''}`)}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        isDeleting={isPendingDelete}
        title={i18n.t('forms.deleteConfirmTitle')}
        description={i18n.t('categories.deleteDescription', {
          defaultValue: 'La catégorie {name} sera définitivement supprimée.'
        })}
        itemName={deletingCatName}
        blockedBy={deleteBlockedBy}
      />
    </motion.div>
  );
}

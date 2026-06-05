import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { FilterBar } from '@shared/components/ui/filter-bar';
import { useDiscountFilterConfigs } from '../constants/filter-configs';
import { EmptyState } from '@shared/components/ui/empty-state';
import { DiscountsTable } from '../components/discounts-table';
import { DiscountDrawer } from '../components/discounts-drawer';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { Button } from '@shared/components/ui/button';
import { useFilters } from '@shared/hooks/use-filters';
import { PageHeader } from '@shared/components/ui/page-header';
import { Loader } from '@shared/components/ui/loader';
import { PAGE_SIZES } from '@shared/constants/page-sizes';
import { useGetDiscounts } from '../api/get-discounts';
import { useGetDiscountsStats } from '../api/get-discounts-stats';
import { DiscountStatus, DiscountType } from '@shared/types/enum';
import { KpiGrid } from '@shared/components/ui/kpi-card';
import { Tag, CheckCircle, CalendarClock, TimerOff } from 'lucide-react';
import type { DiscountNode, DiscountEditPromo } from '../types';
import { DeleteBar } from '@shared/components/ui/delete-bar';
import { DeleteModal } from '@shared/components/ui/delete-model';
import { useStore } from '@shared/store';
import { useDeleteDiscountsMutation } from '../api/delete-discounts';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { INITIAL_DISCOUNT_FILTERS } from '@shared/constants/initial-filters';

export function DiscountPage() {
  const { i18n } = useTranslation();
  const { filters, setFilter, resetFilters, activeCount } = useFilters(
    INITIAL_DISCOUNT_FILTERS
  );
  const filterConfig = useDiscountFilterConfigs();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [selectedDiscounts, setSelectedDiscounts] = useState<DiscountNode[]>(
    []
  );
  const [deletingDiscount, setDeletingDiscount] = useState<DiscountNode | null>(
    null
  );
  const [editingPromo, setEditingPromo] = useState<DiscountEditPromo | null>(
    null
  );

  const { modal, openModal, closeModal, openDrawer } = useStore();
  const isDeleteModalOpen =
    modal === 'deleteDiscounts' || modal?.startsWith('deleteDiscount-');

  const { data: discounts, isPending } = useGetDiscounts({
    queryParamsInput: {
      page,
      limit: pageSize,
      ...(filters.search && { search: filters.search }),
      ...(filters.status && { status: filters.status as DiscountStatus }),
      ...(filters.type && { discountType: filters.type as DiscountType })
    }
  });

  const { data: discountsStats } = useGetDiscountsStats();

  const records = discounts?.data.nodes ?? [];
  const totalRecords = discounts?.data?.pageInfo?.totalCount ?? 0;
  const globalTotal = discountsStats?.data?.total ?? 0;

  const { mutate: deleteDiscounts, isPending: isPendingDelete } =
    useDeleteDiscountsMutation({
      mutationConfig: {
        onSuccess: () => {
          closeModal();
          setDeletingDiscount(null);
          setSelectedDiscounts([]);
          showSuccessNotification(i18n.t('promos.deleted'));
        }
      }
    });

  const handleNew = () => {
    setEditingPromo(null);
    openDrawer('discountDrawer-new');
  };

  const handleEdit = (id: string) => {
    const discount = records.find((d) => d.id === id);
    if (!discount) return;
    setEditingPromo({
      id: discount.id,
      name: discount.name,
      discountType: discount.discountType,
      discountValue: discount.discountValue,
      startDate: discount.startDate,
      endDate: discount.endDate,
      categoryIds: discount.categories?.map((c) => c.id) ?? [],
      productIds: discount.products.map((p) => p.id),
      selectedProducts: discount.products.map((p) => ({
        id: p.id,
        productDisplayName: p.productDisplayName,
        description: p.description,
        stockStatus: p.stockStatus,
        stock: p.stock,
        maxQuantityPerOrder: p.maxQuantityPerOrder ?? 0,
        price: p.price,
        images: p.images,
        discount: null
      }))
    });
    openDrawer(`discountDrawer-${id}`);
  };

  const handleDelete = (id: string) => {
    setDeletingDiscount(records.find((d) => d.id === id) ?? null);
    openModal(`deleteDiscount-${id}`);
  };

  const handleBulkDelete = () => {
    if (selectedDiscounts.length === 0) return;
    setDeletingDiscount(null);
    openModal('deleteDiscounts');
  };

  const handleCloseDelete = () => {
    closeModal();
    setDeletingDiscount(null);
  };

  const handleConfirmDelete = () => {
    const discountIds = deletingDiscount
      ? [deletingDiscount.id]
      : selectedDiscounts.map((d) => d.id);
    if (discountIds.length === 0) return;
    deleteDiscounts({ body: { discountIds } });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title={i18n.t('promos.title')}
        actions={
          <Button
            size="lg"
            onClick={handleNew}
            className="gradient-primary text-white rounded-full shadow-amber transition-all hover:brightness-110"
          >
            <Plus className="h-4 w-4 mr-2" />
            {i18n.t('promos.new')}
          </Button>
        }
      />

      <KpiGrid
        cards={[
          {
            label: i18n.t('kpi.total'),
            value: globalTotal,
            icon: Tag,
            color: 'purple'
          },
          {
            label: i18n.t('promos.status.ACTIVE'),
            value: discountsStats?.data?.active ?? 0,
            icon: CheckCircle,
            color: 'success'
          },
          {
            label: i18n.t('promos.status.SCHEDULED'),
            value: discountsStats?.data?.scheduled ?? 0,
            icon: CalendarClock,
            color: 'info'
          },
          {
            label: i18n.t('promos.status.EXPIRED'),
            value: discountsStats?.data?.expired ?? 0,
            icon: TimerOff,
            color: 'destructive'
          }
        ]}
      />

      <div className="glass-card overflow-hidden">
        <FilterBar
          filters={filterConfig}
          values={filters}
          onChange={(k, v) =>
            setFilter(k as keyof typeof INITIAL_DISCOUNT_FILTERS, v)
          }
          onReset={resetFilters}
          activeCount={activeCount}
          totalResults={totalRecords}
        />

        <AnimatePresence>
          {selectedDiscounts.length > 0 && (
            <DeleteBar
              count={selectedDiscounts.length}
              onDeselect={() => setSelectedDiscounts([])}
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
            <DiscountsTable
              data={records}
              onEdit={handleEdit}
              onDelete={handleDelete}
              selectedRecords={selectedDiscounts}
              onSelectedRecordsChange={setSelectedDiscounts}
            />
            <PaginationBar
              page={page}
              pageSize={pageSize}
              totalRecords={totalRecords}
              pageSizes={PAGE_SIZES}
              onPageChange={setPage}
              onPageSizeChange={setPageSize}
            />
          </>
        )}
      </div>

      <DiscountDrawer promo={editingPromo} />

      <DeleteModal
        open={!!isDeleteModalOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        isDeleting={isPendingDelete}
        title={i18n.t('forms.deleteConfirmTitle')}
        description={
          deletingDiscount
            ? i18n.t('promos.deleteDescription')
            : i18n.t('promos.deleteSelectedDescription')
        }
        itemName={deletingDiscount?.name}
        warning={
          deletingDiscount?.status === 'ACTIVE'
            ? { message: i18n.t('promos.deleteActiveWarning') }
            : undefined
        }
      />
    </motion.div>
  );
}

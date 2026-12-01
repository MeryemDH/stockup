import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, Plus } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { DeleteBar } from '@shared/components/ui/delete-bar';
import { DeleteModal } from '@shared/components/ui/delete-model';
import { EmptyState } from '@shared/components/ui/empty-state';
import { Input } from '@shared/components/ui/input';
import { Loader } from '@shared/components/ui/loader';
import { PageHeader } from '@shared/components/ui/page-header';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { PAGE_SIZES } from '@shared/constants/page-sizes';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { useStore } from '@shared/store';
import { useDeleteHomeBanners } from '../api/delete-home-banners';
import { useGetHomeBanners } from '../api/get-home-banners';
import { HomeBannerDrawer } from '../components/home-banner-drawer';
import { HomeBannersTable } from '../components/home-banners-table';
import type { HomeBannerNode } from '../types';

export function HomeBannersPage() {
  const { i18n } = useTranslation();
  const { modal, openModal, closeModal, openDrawer } = useStore();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [selected, setSelected] = useState<HomeBannerNode[]>([]);
  const [editingBanner, setEditingBanner] = useState<HomeBannerNode | null>(
    null
  );
  const [deletingBanner, setDeletingBanner] = useState<HomeBannerNode | null>(
    null
  );

  const { data, isPending } = useGetHomeBanners({
    queryParamsInput: {
      page,
      limit: pageSize,
      ...(search.trim() && { search: search.trim() }),
      ...(status && { isActive: status === 'active' })
    }
  });

  const records = data?.data.nodes ?? [];
  const totalRecords = data?.data.pageInfo?.totalCount ?? 0;

  const isDeleteModalOpen =
    modal === 'deleteHomeBanners' || modal?.startsWith('deleteHomeBanner-');

  const { mutate: deleteBanners, isPending: isDeleting } = useDeleteHomeBanners(
    {
      mutationConfig: {
        onSuccess: () => {
          closeModal();
          setDeletingBanner(null);
          setSelected([]);
          showSuccessNotification(i18n.t('homeBanners.deleted'));
        }
      }
    }
  );

  const handleNew = () => {
    setEditingBanner(null);
    openDrawer('homeBannerDrawer-new');
  };

  const handleEdit = (id: string) => {
    setEditingBanner(records.find((banner) => banner.id === id) ?? null);
    openDrawer(`homeBannerDrawer-${id}`);
  };

  const handleDelete = (id: string) => {
    setDeletingBanner(records.find((banner) => banner.id === id) ?? null);
    openModal(`deleteHomeBanner-${id}`);
  };

  const handleBulkDelete = () => {
    if (selected.length === 0) return;
    setDeletingBanner(null);
    openModal('deleteHomeBanners');
  };

  const handleConfirmDelete = () => {
    const bannerIds = deletingBanner
      ? [deletingBanner.id]
      : selected.map((banner) => banner.id);
    if (bannerIds.length === 0) return;
    deleteBanners({ body: { bannerIds } });
  };

  const resetFilters = () => {
    setSearch('');
    setStatus('');
    setPage(1);
  };

  const hasFilters = search.trim().length > 0 || status.length > 0;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title={i18n.t('homeBanners.pageTitle')}
        actions={
          <Button
            size="lg"
            onClick={handleNew}
            className="gradient-primary text-white rounded-full shadow-amber"
          >
            <Plus className="h-4 w-4 mr-2" />
            {i18n.t('homeBanners.new')}
          </Button>
        }
      />

      <div className="glass-card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-(--border) p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder={i18n.t('homeBanners.searchPlaceholder')}
              className="sm:max-w-sm"
            />
            <select
              className="h-10 rounded-xl border border-(--border) bg-(--background) px-3 text-sm text-(--foreground)"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">{i18n.t('homeBanners.allStatuses')}</option>
              <option value="active">{i18n.t('common.active')}</option>
              <option value="inactive">{i18n.t('common.inactive')}</option>
            </select>
          </div>
          <div className="flex items-center gap-3 text-xs text-(--muted-foreground)">
            <ImagePlus className="h-4 w-4" />
            {totalRecords} {i18n.t('common.results')}
          </div>
        </div>

        <AnimatePresence>
          {selected.length > 0 && (
            <DeleteBar
              count={selected.length}
              onDeselect={() => setSelected([])}
              onDelete={handleBulkDelete}
            />
          )}
        </AnimatePresence>

        {isPending ? (
          <Loader />
        ) : records.length === 0 ? (
          <EmptyState hasFilters={hasFilters} onReset={resetFilters} />
        ) : (
          <>
            <HomeBannersTable
              data={records}
              selectedRecords={selected}
              onSelectedRecordsChange={setSelected}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
            <PaginationBar
              page={page}
              pageSize={pageSize}
              totalRecords={totalRecords}
              pageSizes={PAGE_SIZES}
              onPageChange={setPage}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setPage(1);
              }}
            />
          </>
        )}
      </div>

      <HomeBannerDrawer banner={editingBanner} />

      <DeleteModal
        open={!!isDeleteModalOpen}
        onClose={() => {
          closeModal();
          setDeletingBanner(null);
        }}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
        title={i18n.t('forms.deleteConfirmTitle')}
        description={
          deletingBanner
            ? i18n.t('homeBanners.deleteDescription')
            : i18n.t('homeBanners.deleteSelectedDescription')
        }
        itemName={deletingBanner?.title}
      />
    </motion.div>
  );
}

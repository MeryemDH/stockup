import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Send, Clock, AlertCircle, Plus } from 'lucide-react';
import { PageHeader } from '@shared/components/ui/page-header';
import { FilterBar } from '@shared/components/ui/filter-bar';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { Loader } from '@shared/components/ui/loader';
import { EmptyState } from '@shared/components/ui/empty-state';
import { DeleteBar } from '@shared/components/ui/delete-bar';
import { DeleteModal } from '@shared/components/ui/delete-model';
import { KpiGrid } from '@shared/components/ui/kpi-card';
import { Button } from '@shared/components/ui/button';
import { useFilters } from '@shared/hooks/use-filters';
import { PAGE_SIZES, INITIAL_PAGE } from '@shared/constants/page-sizes';
import { INITIAL_CUSTOM_NOTIF_FILTERS } from '@shared/constants/initial-filters';
import { CustomNotificationStatus } from '@shared/types/enum';
import { useStore } from '@shared/store';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { useGetCustomNotifications } from '../api/get-custom-notifications';
import { useGetCustomNotificationsStats } from '../api/get-custom-notifications-stats';
import { useDeleteCustomNotifications } from '../api/delete-custom-notifications';
import { useCustomNotifFilterConfigs } from '../constants/filter-configs';
import { CustomNotificationsTable } from '../components/custom-notifications-table';
import { CustomNotificationDrawer } from '../components/custom-notifications-drawer';
import type { CustomNotificationNode } from '../types';

/* -------------------------------------------------------------------------- */
/*                               Component                                    */
/* -------------------------------------------------------------------------- */

export function CustomNotificationsPage() {
  const { i18n } = useTranslation();
  const { filters, setFilter, resetFilters, activeCount } = useFilters(
    INITIAL_CUSTOM_NOTIF_FILTERS
  );
  const filterConfigs = useCustomNotifFilterConfigs();
  const [page, setPage] = useState(INITIAL_PAGE);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [selected, setSelected] = useState<CustomNotificationNode[]>([]);
  const [editingNotif, setEditingNotif] =
    useState<CustomNotificationNode | null>(null);
  const [viewingNotif, setViewingNotif] =
    useState<CustomNotificationNode | null>(null);
  const [repeatingNotif, setRepeatingNotif] =
    useState<CustomNotificationNode | null>(null);
  const [deletingNotif, setDeletingNotif] =
    useState<CustomNotificationNode | null>(null);

  const { modal, openModal, closeModal, openDrawer } = useStore();
  const isDeleteModalOpen =
    modal?.startsWith('deleteCustomNotif') ?? false;

  /* ─── Query ────────────────────────────────────────────────────────────── */

  const { data, isPending } = useGetCustomNotifications({
    queryParamsInput: {
      page,
      limit: pageSize,
      ...(filters.search && { search: filters.search }),
      ...(filters.status && {
        status: filters.status as CustomNotificationStatus
      })
    }
  });

  const { data: customNotificationsStats } = useGetCustomNotificationsStats();

  const records = data?.data.nodes ?? [];
  const totalRecords = data?.data.pageInfo?.totalCount ?? 0;
  const globalTotal = customNotificationsStats?.data?.total ?? 0;

  /* ─── KPI counts ───────────────────────────────────────────────────────── */

  const scheduled = customNotificationsStats?.data?.scheduled ?? 0;
  const sent = customNotificationsStats?.data?.sent ?? 0;
  const failed = customNotificationsStats?.data?.failed ?? 0;

  /* ─── Delete mutation ──────────────────────────────────────────────────── */

  const { mutate: deleteNotifs, isPending: isPendingDelete } =
    useDeleteCustomNotifications({
      mutationConfig: {
        onSuccess: () => {
          closeModal();
          setDeletingNotif(null);
          setSelected([]);
          showSuccessNotification(i18n.t('customNotifications.deleted'));
        }
      }
    });

  /* ─── Handlers ─────────────────────────────────────────────────────────── */

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(INITIAL_PAGE);
  };

  const handleNew = () => {
    setEditingNotif(null);
    setViewingNotif(null);
    setRepeatingNotif(null);
    openDrawer('customNotifDrawer-new');
  };

  const handleView = (id: string) => {
    const record = records.find((r) => r.id === id) ?? null;
    setViewingNotif(record);
    setEditingNotif(null);
    setRepeatingNotif(null);
    openDrawer(`customNotifDrawer-view-${id}`);
  };

  const handleEdit = (id: string) => {
    const record = records.find((r) => r.id === id) ?? null;
    setEditingNotif(record);
    setViewingNotif(null);
    setRepeatingNotif(null);
    openDrawer(`customNotifDrawer-${id}`);
  };

  const handleRepeat = (id: string) => {
    const record = records.find((r) => r.id === id) ?? null;
    setRepeatingNotif(record);
    setEditingNotif(null);
    setViewingNotif(null);
    openDrawer(`customNotifDrawer-repeat-${id}`);
  };

  const handleDelete = (id: string) => {
    setDeletingNotif(records.find((r) => r.id === id) ?? null);
    openModal(`deleteCustomNotif-${id}`);
  };

  const handleBulkDelete = () => {
    if (selected.length === 0) return;
    setDeletingNotif(null);
    openModal('deleteCustomNotifs');
  };

  const handleCloseDelete = () => {
    closeModal();
    setDeletingNotif(null);
  };

  const handleConfirmDelete = () => {
    const ids = deletingNotif
      ? [deletingNotif.id]
      : selected.map((r) => r.id);
    if (ids.length === 0) return;
    deleteNotifs({ body: { notificationsIds: ids } });
  };

  /* ─── Render ────────────────────────────────────────────────────────────── */

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title={i18n.t('customNotifications.pageTitle')}
        actions={
          <Button
            size="lg"
            onClick={handleNew}
            className="gradient-primary text-white rounded-full shadow-amber"
          >
            <Plus className="h-4 w-4 mr-2" />
            {i18n.t('customNotifications.new')}
          </Button>
        }
      />

      <KpiGrid
        cards={[
          {
            label: i18n.t('kpi.total'),
            value: globalTotal,
            icon: Bell,
            color: 'purple'
          },
          {
            label: i18n.t('customNotifications.status.SCHEDULED'),
            value: scheduled,
            icon: Clock,
            color: 'warning'
          },
          {
            label: i18n.t('customNotifications.status.SENT'),
            value: sent,
            icon: Send,
            color: 'success'
          },
          {
            label: i18n.t('customNotifications.status.FAILED'),
            value: failed,
            icon: AlertCircle,
            color: 'destructive'
          }
        ]}
      />

      <div className="glass-card overflow-hidden">
        <FilterBar
          filters={filterConfigs}
          values={filters}
          onChange={(k, v) =>
            setFilter(k as keyof typeof INITIAL_CUSTOM_NOTIF_FILTERS, v)
          }
          onReset={resetFilters}
          activeCount={activeCount}
        />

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
          <EmptyState hasFilters={activeCount > 0} onReset={resetFilters} />
        ) : (
          <>
            <CustomNotificationsTable
              data={records}
              selectedRecords={selected}
              onSelectedRecordsChange={setSelected}
              onView={handleView}
              onEdit={handleEdit}
              onRepeat={handleRepeat}
              onDelete={handleDelete}
            />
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

      <CustomNotificationDrawer
        notification={viewingNotif ?? editingNotif ?? repeatingNotif}
        viewMode={!!viewingNotif}
        repeatMode={!!repeatingNotif}
      />

      <DeleteModal
        open={isDeleteModalOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        isDeleting={isPendingDelete}
        title={i18n.t('forms.deleteConfirmTitle')}
        description={
          deletingNotif
            ? i18n.t('customNotifications.deleteDescription')
            : i18n.t('customNotifications.deleteSelectedDescription')
        }
        itemName={
          deletingNotif
            ? getLocalizedText({
                text: deletingNotif.titleI18n,
                language: i18n.language
              })
            : undefined
        }
        warning={
          deletingNotif?.status === CustomNotificationStatus.SENT
            ? { message: i18n.t('customNotifications.deleteSentWarning') }
            : undefined
        }
      />
    </motion.div>
  );
}

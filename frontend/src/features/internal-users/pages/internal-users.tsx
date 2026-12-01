/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState } from 'react';
import { router } from '@shared/provider/RouterProvider';
import { Button } from '@shared/components/ui';
import { AdminUsersTable } from '../components/internal-users-table';
import { UserDrawer } from '../components/internal-users-drawer';
import { Plus } from 'lucide-react';
import { PageHeader } from '@shared/components/ui/page-header';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { FilterBar } from '@shared/components/ui/filter-bar';
import { DeleteBar } from '@shared/components/ui/delete-bar';
import { PaginationBar } from '@shared/components/ui/pagination-bar';
import { PAGE_SIZES } from '@shared/constants/page-sizes';
import { useStore } from '@shared/store';
import { DeleteModal } from '@shared/components/ui/delete-model';
import { AdminUserNode } from '../types';
import { UserAccountStatus, UserRole } from '@shared/types/enum';
import { KpiGrid } from '@shared/components/ui/kpi-card';
import { Users, UserCheck, Shield, Headphones } from 'lucide-react';
import { useGetInternalUsers } from '../api/get-internal-users';
import { useGetInternalUsersStats } from '../api/get-internal-users-stats';
import { useDeleteInternalUsersMutation } from '../api/delete-internal-users';
import { Loader } from '@shared/components/ui/loader';
import { EmptyState } from '@shared/components/ui/empty-state';
import { useFilters } from '@shared/hooks/use-filters';
import { useAdminUsersFilterConfigs } from '../constants/filter-config';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { INITIAL_INTERNAL_USERS_FILTERS } from '@shared/constants/initial-filters';

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */
export function InternalUsersPage() {
  const { i18n } = useTranslation();
  const filterConfig = useAdminUsersFilterConfigs();

  const { filters, setFilter, resetFilters, activeCount } = useFilters(
    INITIAL_INTERNAL_USERS_FILTERS
  );

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0]);
  const [deletingUser, setDeletingUser] = useState<AdminUserNode | null>(null);
  const [editingUser, setEditingUser] = useState<AdminUserNode | null>(null);
  const [selectedUsers, setSelectedUsers] = useState<AdminUserNode[]>([]);

  const { modal, openModal, closeModal, openDrawer } = useStore();

  const isDeleteModalOpen = modal?.startsWith('deleteUser-');

  /* ----------------------------- Queries ----------------------------------- */
  const { data: internalUsers, isPending } = useGetInternalUsers({
    queryParamsInput: {
      page,
      limit: pageSize,
      ...(filters.search && { search: filters.search }),
      ...(filters.accountStatus && {
        accountStatus:
          filters.accountStatus === UserAccountStatus.ACTIVE
            ? UserAccountStatus.ACTIVE
            : UserAccountStatus.INACTIVE
      }),
      ...(filters.role && {
        role:
          filters.role === UserRole.ADMIN ? UserRole.ADMIN : UserRole.SUPPORT
      })
    }
  });

  const { data: internalUsersStats } = useGetInternalUsersStats();

  const records = internalUsers?.data.nodes ?? [];
  const totalRecords = internalUsers?.data.pageInfo?.totalCount ?? 0;
  const globalTotal = internalUsersStats?.data?.total ?? 0;

  /* ----------------------------- Mutations --------------------------------- */
  const { mutate: deleteUsers, isPending: isDeleting } =
    useDeleteInternalUsersMutation({
      mutationConfig: {
        onSuccess: () => {
          showSuccessNotification(i18n.t('forms.success.deleted'));
          setSelectedUsers([]);
          handleCloseDelete();
        }
      }
    });

  /* ----------------------------- Handlers ---------------------------------- */
  const handleEdit = (id: string) => {
    const user = records.find((u) => u.id === id) ?? null;
    setEditingUser(user);
    openDrawer(`userDrawer-${id}`);
  };

  const handleCreate = () => {
    setEditingUser(null);
    openDrawer('userDrawer-new');
  };

  const handleDelete = (id: string) => {
    setDeletingUser(records.find((u) => u.id === id) ?? null);
    openModal(`deleteUser-${id}`);
  };

  const handleBulkDelete = () => {
    setDeletingUser(null);
    openModal('deleteUser-selected');
  };

  const handleCloseDelete = () => {
    closeModal();
    setDeletingUser(null);
  };

  const handleConfirmDelete = () => {
    deleteUsers({
      body: {
        internalUserIds: deletingUser
          ? [deletingUser.id]
          : selectedUsers.map((u) => u.id)
      }
    });
  };

  const handleRowClick = (user: AdminUserNode) => {
    router.navigate({
      to: `/internal-users/$userId`,
      params: { userId: user.id }
    });
  };

  /* -------------------------------- Render --------------------------------- */
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader
        title={i18n.t('users.title')}
        actions={
          <Button
            size="lg"
            className="gradient-primary text-white rounded-full shadow-amber transition-all hover:brightness-110"
            onClick={handleCreate}
          >
            <Plus className="h-4 w-4 mr-2" />
            {i18n.t('users.createUser')}
          </Button>
        }
      />

      <KpiGrid
        cards={[
          {
            label: i18n.t('kpi.total'),
            value: globalTotal,
            icon: Users,
            color: 'purple'
          },
          {
            label: i18n.t('kpi.active'),
            value: internalUsersStats?.data?.active ?? 0,
            icon: UserCheck,
            color: 'success'
          },
          {
            label: i18n.t('kpi.admins'),
            value: internalUsersStats?.data?.admins ?? 0,
            icon: Shield,
            color: 'info'
          },
          {
            label: i18n.t('kpi.support'),
            value: internalUsersStats?.data?.support ?? 0,
            icon: Headphones,
            color: 'warning'
          }
        ]}
      />

      <div className="glass-card overflow-hidden">
        <FilterBar
          filters={filterConfig}
          values={filters}
          onChange={(k, v) =>
            setFilter(k as keyof typeof INITIAL_INTERNAL_USERS_FILTERS, v)
          }
          onReset={resetFilters}
          activeCount={activeCount}
          totalResults={totalRecords}
        />

        <AnimatePresence>
          {selectedUsers.length > 0 && (
            <DeleteBar
              count={selectedUsers.length}
              onDeselect={() => setSelectedUsers([])}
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
            <AdminUsersTable
              data={records}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onRowClick={handleRowClick}
              selectedRecords={selectedUsers}
              onSelectedRecordsChange={setSelectedUsers}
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

      <DeleteModal
        open={!!isDeleteModalOpen}
        onClose={handleCloseDelete}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
        title={i18n.t('forms.deleteConfirmTitle')}
        description={
          deletingUser
            ? i18n.t('users.deleteDescription')
            : i18n.t('users.deleteSelectedDescription', {
                count: selectedUsers.length
              })
        }
        itemName={
          deletingUser?.username ??
          `${selectedUsers.length} ${i18n.t('users.users')}`
        }
      />

      <UserDrawer user={editingUser} />
    </motion.div>
  );
}

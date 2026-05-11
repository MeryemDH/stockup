/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { useParams } from '@tanstack/react-router';
import { useStore } from '@shared/store';
import { DeleteModal } from '@shared/components/ui/delete-model';
import { UserDrawer } from '../components/internal-users-drawer';
import { AdminUserNode } from '../types';
import { PageHeader } from '@shared/components/ui/page-header';
import { UserDeactivateModal } from '@shared/components/ui/desactivate-model';
import { InternalUserProfileCard } from '../components/internal-user-profile-card';
import { InternalUserAccount } from '../components/internal-users-account';
import { RecentActivityCard } from '@shared/components/ui/recent-activity-card';
import { useGetInternalUserById } from '../api/get-internal.user';
import { useUpdateInternalUser } from '../api/update-internal-users';
import { useDeleteInternalUsersMutation } from '../api/delete-internal-users';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { Loader } from '@shared/components/ui/loader';
import { UserAccountStatus } from '@shared/types/enum';
import { router } from '@shared/provider/RouterProvider';

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */
export default function InternalUserInfoPage() {
  const { userId } = useParams({ from: '/_private/internal-users/$userId/' });
  const { i18n } = useTranslation();

  const { modal, openModal, closeModal, openDrawer } = useStore();

  const [deactivatingUser, setDeactivatingUser] =
    useState<AdminUserNode | null>(null);
  const [deletingUser, setDeletingUser] = useState<AdminUserNode | null>(null);
  const [editingUser, setEditingUser] = useState<AdminUserNode | null>(null);

  const isDeactivateModalOpen = modal?.startsWith('deactivateUser-');
  const isDeleteModalOpen = modal?.startsWith('deleteUser-');

  /* ----------------------------- Queries ----------------------------------- */
  const {
    data: userData,
    isPending,
    isError,
  } = useGetInternalUserById({ userId });
  const userNode = userData?.data;

  /* ----------------------------- Mutations --------------------------------- */
  const { mutate: updateUser, isPending: isUpdating } = useUpdateInternalUser({
    mutationConfig: {
      onSuccess: () => {
        showSuccessNotification(i18n.t('forms.success.updated'));
        closeModal();
        setDeactivatingUser(null);
      },
    },
  });

  const { mutate: deleteUsers, isPending: isDeleting } =
    useDeleteInternalUsersMutation({
      mutationConfig: {
        onSuccess: () => {
          showSuccessNotification(i18n.t('forms.success.deleted'));
          closeModal();
          router.navigate({ to: '/internal-users' });
        },
      },
    });

  /* ----------------------------- Guards ------------------------------------ */
  if (isPending) return <Loader />;
  if (isError || !userNode) {
    router.navigate({ to: '/internal-users' });
    return null;
  }

  /* ----------------------------- Handlers ---------------------------------- */
  const handleEdit = () => {
    setEditingUser(userNode);
    openDrawer(`userDrawer-${userNode.id}`);
  };

  const handleDeactivate = () => {
    setDeactivatingUser(userNode);
    openModal(`deactivateUser-${userNode.id}`);
  };

  const handleDelete = () => {
    setDeletingUser(userNode);
    openModal(`deleteUser-${userNode.id}`);
  };

  const handleConfirmDeactivate = () => {
    if (!deactivatingUser?.id) return;
    updateUser({
      params: { userId: deactivatingUser.id },
      body: { accountStatus: UserAccountStatus.INACTIVE },
    });
  };

  const handleConfirmDelete = () => {
    if (!deletingUser?.id) return;
    deleteUsers({ body: { internalUserIds: [deletingUser.id] } });
  };

  const handleOnclick = () => {
    router.navigate({ to: '/internal-users' });
  };

  /* -------------------------------- Render --------------------------------- */
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
      {/* Header */}
      <div className="flex flex-row gap-3">
        <Button variant="ghost" size="icon" onClick={handleOnclick}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <PageHeader title={i18n.t('users.profile.title')} />
      </div>

      {/* Banner profile card — full width */}
      <InternalUserProfileCard
        user={userNode}
        onEdit={handleEdit}
        onDeactivate={handleDeactivate}
        onDelete={handleDelete}
      />

      {/* Bottom sections — 2 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <InternalUserAccount user={userNode} />

        <div className="glass-card p-6">
          <h2 className="text-base font-heading font-bold mb-4">
            {i18n.t('users.profile.recentActivity')}
          </h2>
          <RecentActivityCard userId={userId} />
        </div>
      </div>

      {/* Modals */}
      <UserDeactivateModal
        open={!!isDeactivateModalOpen}
        onClose={() => {
          closeModal();
          setDeactivatingUser(null);
        }}
        onConfirm={handleConfirmDeactivate}
        isLoading={isUpdating}
        user={deactivatingUser}
      />

      <DeleteModal
        open={!!isDeleteModalOpen}
        onClose={() => {
          closeModal();
          setDeletingUser(null);
        }}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
        title={i18n.t('forms.deleteConfirmTitle')}
        description={i18n.t('users.deleteDescription')}
        itemName={deletingUser?.username}
      />

      <UserDrawer user={editingUser} />
    </motion.div>
  );
}
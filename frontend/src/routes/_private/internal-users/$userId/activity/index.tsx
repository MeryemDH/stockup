/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useStore } from '@shared/store';
import { UserRole } from '@shared/types/enum';
import { createFileRoute, redirect } from '@tanstack/react-router';

/* -------------------------------------------------------------------------- */
/*                                     Route                                  */
/* -------------------------------------------------------------------------- */
export const Route = createFileRoute('/_private/internal-users/$userId/activity/')({
  beforeLoad: async () => {
    const user = await useStore.getState().getSession();
    if (!user || user.role !== UserRole.ADMIN) {
      throw redirect({ to: '/unauthorized' });
    }
  },
});

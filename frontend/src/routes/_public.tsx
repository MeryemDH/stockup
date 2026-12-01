/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { useStore } from '@shared/store';
import { createFileRoute, redirect } from '@tanstack/react-router';

/* -------------------------------------------------------------------------- */
/*                              Pathless Route                                */
/* -------------------------------------------------------------------------- */

export const Route = createFileRoute('/_public')({
  beforeLoad: async () => {
    const { authenticatedUser } = useStore.getState();
    if (authenticatedUser) {
      throw redirect({
        to: '/dashboard'
      });
    }
  }
});

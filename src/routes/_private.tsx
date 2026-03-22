/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { useStore } from '@shared/store';
import { createFileRoute, redirect } from '@tanstack/react-router';

/* -------------------------------------------------------------------------- */
/*                              Pathless Route                                */
/* -------------------------------------------------------------------------- */
export const Route = createFileRoute('/_private')({
  beforeLoad: async ({ location }) => {
    const { authenticatedUser } = useStore.getState();

    if (!authenticatedUser) {
      throw redirect({
        to: '/sign-in',
        search: { callbackUrl: location.pathname }
      });
    }

    return { session: authenticatedUser };
  }
});

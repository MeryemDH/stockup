/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */  
/* -------------------------------------------------------------------------- */
import { createLazyFileRoute } from '@tanstack/react-router';
import UserActivityPage from '@features/internal-users/pages/user-activity-page';

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */
export const Route = createLazyFileRoute('/_private/internal-users/$userId/activity/')({
  component: UserActivityPage,
});

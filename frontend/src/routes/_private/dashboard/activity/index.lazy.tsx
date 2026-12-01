/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */  
/* -------------------------------------------------------------------------- */
import { createLazyFileRoute } from '@tanstack/react-router';
import ActivityPage from '@features/dashboard/pages/activity-page';

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */
export const Route = createLazyFileRoute('/_private/dashboard/activity/')({
  component: ActivityPage,
});

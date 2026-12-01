/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { createLazyFileRoute } from '@tanstack/react-router';
import { CustomNotificationsPage } from '@features/custom-notifications/pages/custom-notifications';

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */
export const Route = createLazyFileRoute('/_private/custom-notifications/')({
  component: CustomNotificationsPage
});

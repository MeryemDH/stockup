/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { createLazyFileRoute } from '@tanstack/react-router';
import TrackingPage from '@features/tracking-analytics/pages/tracking-analytics';

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */
export const Route = createLazyFileRoute('/_private/tracking-analytics/')({
  component: TrackingPage
});

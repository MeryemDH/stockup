/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router';

// Page
import OrdersPage from '@features/orders/pages/orders';

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private/orders/')({
  component: OrdersPage
});

/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { OrderDetailPage } from '@features/orders/pages/order-detail';
import { createLazyFileRoute } from '@tanstack/react-router';

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private/orders/$orderId/')({
  component: OrderDetailPage
});

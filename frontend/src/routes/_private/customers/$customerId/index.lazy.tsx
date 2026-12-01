/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { CustomerProfilePage } from '@features/customers/pages/customer-profile';
import { createLazyFileRoute } from '@tanstack/react-router';

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private/customers/$customerId/')({
  component: CustomerProfilePage
});

/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { CustomerProfilePage } from '@features/customers/pages/customer-profile';
import { createLazyFileRoute } from '@tanstack/react-router';

// Page

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private/customers/$customerId/')({
  component: CustomerProfilePage
});

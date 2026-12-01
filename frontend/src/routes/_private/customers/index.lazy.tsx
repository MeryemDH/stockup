/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router';

// Page
import { CustomersPage } from '@features/customers/pages/customers';
/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private/customers/')({
  component: CustomersPage
});

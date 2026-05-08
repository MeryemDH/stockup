/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router';

// Page
import { DiscountPage } from '@features/discounts/pages/discounts';

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private/discounts/')({
  component: DiscountPage
});

/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import Products from '@features/products/pages/products';
import { createLazyFileRoute } from '@tanstack/react-router';

// Page

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private/products/')({
  component: Products
});

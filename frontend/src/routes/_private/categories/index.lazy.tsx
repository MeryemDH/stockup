/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router'

// Page
import Categories from '@features/categories/pages/categories'

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private/categories/')({
  component: Categories,
})

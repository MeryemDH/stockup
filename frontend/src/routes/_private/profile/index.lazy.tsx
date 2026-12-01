/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router'

// Page
import AdminProfile from '@features/profile/pages/admin-profile'

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private/profile/')({
  component: AdminProfile,
})

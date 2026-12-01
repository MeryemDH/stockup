/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router'

// Page
import InternalUserInfoPage from '@features/internal-users/pages/internal-user-profile'

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private/internal-users/$userId/')({
  component: InternalUserInfoPage,
})

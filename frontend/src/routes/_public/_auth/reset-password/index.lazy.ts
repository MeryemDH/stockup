/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router'

// UI local components
import Loading from '@shared/components/loading'

//Page
import ResetPasswordPage from '@features/auth/pages/reset-password'

/* ------------------------------------------------------------------------------ */
/*                                Lazy  Route                                     */
/* ------------------------------------------------------------------------------ */
export const Route = createLazyFileRoute('/_public/_auth/reset-password/')({
  /* ******************************* pendingComponent ****************************** */
  pendingComponent: Loading,

  /* ********************************** component ********************************* */
  component: ResetPasswordPage,
})

/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// UI local components
import ForgotPassword from '@features/auth/pages/forgot-password'
import Loading from '@shared/components/loading'

//Page

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router'

/* ------------------------------------------------------------------------------ */
/*                                Lazy  Route                                     */
/* ------------------------------------------------------------------------------ */
export const Route = createLazyFileRoute('/_public/_auth/forgot-password/')({
  /* ******************************* pendingComponent ****************************** */
  pendingComponent: Loading,

  /* ********************************** component ********************************* */
  component: ForgotPassword,
})

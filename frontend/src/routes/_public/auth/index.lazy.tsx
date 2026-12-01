/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router';

// UI local components
import Loading from '@shared/components/loading';

// Page
import { SignIn } from '@features/auth/pages/sign-in/sign-in';

/* -------------------------------------------------------------------------- */
/*                                 Lazy Route                                 */
/* -------------------------------------------------------------------------- */
export const Route = createLazyFileRoute('/_public/auth/')({
  /* ******************************* pendingComponent ****************************** */
  pendingComponent: Loading,

  /* ********************************** component ********************************* */
  component: SignIn
});

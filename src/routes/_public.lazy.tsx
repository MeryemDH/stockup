/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router';

// Layouts
import authLayout from '@shared/components/layouts/auth-layout';

/* -------------------------------------------------------------------------- */
/*                            Pathless Lazy Route                             */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_public')({
  component: authLayout
});

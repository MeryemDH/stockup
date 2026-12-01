/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { PrivateLayout } from '@shared/components/layouts/private-layout';
import { createLazyFileRoute } from '@tanstack/react-router';

// Layouts

/* -------------------------------------------------------------------------- */
/*                            Pathless Lazy Route                             */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private')({
  component: PrivateLayout
});

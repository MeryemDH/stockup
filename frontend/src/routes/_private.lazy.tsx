/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router';

// Layouts
import { PrivateLayout } from '@shared/components/layouts/private-layout';


/* -------------------------------------------------------------------------- */
/*                            Pathless Lazy Route                             */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_private')({
  component: PrivateLayout
});

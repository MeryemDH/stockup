/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createLazyFileRoute } from '@tanstack/react-router';

// Layouts
import PublicLayout from '@shared/components/layouts/public-layout';

/* -------------------------------------------------------------------------- */
/*                            Pathless Lazy Route                             */
/* -------------------------------------------------------------------------- */

export const Route = createLazyFileRoute('/_public')({
  component: PublicLayout
});

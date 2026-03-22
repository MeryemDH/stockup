/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import Unauthorized from '@shared/components/unauthorized';
import { createFileRoute } from '@tanstack/react-router';

/* -------------------------------------------------------------------------- */
/*                                     Route                                  */
/* -------------------------------------------------------------------------- */


export const Route = createFileRoute('/_public/unauthorized/')({
  component: RouteComponent
});

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */


function RouteComponent() {
  return <Unauthorized/>
}
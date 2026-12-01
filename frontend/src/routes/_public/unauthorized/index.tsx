/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { Button } from '@shared/components/ui/button';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_public/unauthorized/')({
  component: RouteComponent
});

function RouteComponent() {
  /* ************************************************ RENDERING ****************************************************** */
  return (
    <div className="flex h-screen w-full items-center justify-center gap-4">
      <h2>Ooops, unAuthorized :( </h2>
      <Button onClick={() => window.location.assign(window.location.origin)}>
        Refresh
      </Button>
    </div>
  );
}

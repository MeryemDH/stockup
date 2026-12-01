/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { Button } from '@shared/components/ui/button';



/* -------------------------------------------------------------------------- */
/*                              SubmitButton                                  */
/* -------------------------------------------------------------------------- */

interface SubmitButtonProps {
  label: string;
}

export function SubmitButton({ label }: SubmitButtonProps) {
  return (
    <div className="flex justify-end">
      <Button
        type="submit"
        className="gradient-primary text-primary-foreground rounded-full shadow-amber font-bold "
      >
        {label}
      </Button>
    </div>
  );
}
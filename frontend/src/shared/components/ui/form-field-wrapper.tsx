import { cn } from "@lib/utils";
import { Label } from "./label";

interface FormFieldWrapperProps {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormFieldWrapper({ label, required, error, hint, children, className }: FormFieldWrapperProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
    <Label required={required} error={!!error}>
      {label}
    </Label>
      {children}
      {error && (
        <p className="text-xs text-(--destructive) animate-fade-in">{error}</p>
      )}
      {hint && !error && (
        <p className="text-xs text-(--muted-foreground)">{hint}</p>
      )}
    </div>
  );
}

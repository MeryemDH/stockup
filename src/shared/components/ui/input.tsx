import * as React from 'react';
import { cn } from '@lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      className={cn(
        'h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 dark:bg-input/30 dark:disabled:bg-input/80',
        'focus-visible:border-amber-400 focus-visible:ring-3 focus-visible:ring-amber-400/50',
        'aria-invalid:border-red-500 aria-invalid:ring-3 aria-invalid:ring-red-500/20 focus-visible:aria-invalid:border-red-500 focus-visible:aria-invalid:ring-red-500/50',
        'dark:aria-invalid:border-red-500/70 dark:aria-invalid:ring-red-500/30',
        className
      )}
      {...props}
    />
  )
);

Input.displayName = 'Input';

export { Input };

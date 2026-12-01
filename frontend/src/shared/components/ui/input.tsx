import * as React from 'react';
import { cn } from '@lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    const ariaInvalid = props['aria-invalid'];
    const isInvalid = ariaInvalid === true || ariaInvalid === 'true';

    return (
      <input
        ref={ref}
        type={type}
        data-slot="input"
        className={cn(
          'h-10 w-full min-w-0 rounded-xl border border-(--border) bg-(--background) px-2.5 py-1 text-sm transition-colors outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
          'dark:bg-input/30 dark:disabled:bg-input/80',
          'light:bg-input/25',
          'focus-visible:border-amber-500 ',
          'aria-invalid:border-red-500 aria-invalid:ring-2 aria-invalid:ring-red-500/20 focus-visible:aria-invalid:border-red-500 focus-visible:aria-invalid:ring-red-500/50',
          'dark:aria-invalid:border-red-500/70 dark:aria-invalid:ring-red-500/30',
          isInvalid ? 'border-red-500 ring-2 ring-red-500/20' : undefined,
          'autofill:shadow-[inset_0_0_0px_1000px_(var(--card))] dark:autofill:shadow-[inset_0_0_0px_1000px_(var(--card))]',
          'autofill:text-foreground dark:autofill:text-foreground',
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';

export { Input };

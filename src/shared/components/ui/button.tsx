/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import * as React from 'react';
import { type VariantProps } from 'class-variance-authority';
import { cn } from '@lib/utils';
import { Slot } from '@radix-ui/react-slot';
import { buttonVariants } from './button-variants';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type ButtonVariants = VariantProps<typeof buttonVariants>;


/* -------------------------------------------------------------------------- */
/*                                   Button                                   */
/* -------------------------------------------------------------------------- */
const Button = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<'button'> &
    ButtonVariants & {
      asChild?: boolean;
    }
>(
  (
    {
      className,
      variant = 'default',
      size = 'default',
      asChild = false,
      ...props
    },
    ref
  ) => {
    const Comp = asChild
      ? (Slot as unknown as React.ElementType)
      : ('button' as unknown as React.ElementType);

    return (
      <Comp
        ref={ref}
        data-slot="button"
        data-variant={variant}
        data-size={size}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };

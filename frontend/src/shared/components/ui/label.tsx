import * as React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cn } from '@lib/utils';

interface LabelProps extends React.ComponentProps<typeof LabelPrimitive.Root> {
  required?: boolean;
  error?: boolean;
}

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  LabelProps
>(({ className, required, error, children, ...props }, ref) => {
  return (
    <LabelPrimitive.Root
      ref={ref}
      data-slot="label"
      className={cn(
        'flex items-center gap-2  text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
        error ? 'text-red-500' : '',
        className
      )}
      {...props}
    >
      {children}
      {required && (
        <span className={error ? 'text-red-500' : 'text-amber-400'}>*</span>
      )}{' '}
    </LabelPrimitive.Root>
  );
});
Label.displayName = 'Label';

export { Label };

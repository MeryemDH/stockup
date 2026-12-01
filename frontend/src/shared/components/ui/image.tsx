import * as React from 'react';

import { cn } from '@lib/utils';

export type ImageProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'onError'
> & {
  src?: string | null;
  fallbackSrc?: string;
  onError?: React.ReactEventHandler<HTMLImageElement>;
};

export const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  ({ className, src, fallbackSrc, onError, ...props }, ref) => {
    const initialSrc = src ?? fallbackSrc;
    const [currentSrc, setCurrentSrc] = React.useState<string | undefined>(
      initialSrc ?? undefined
    );

    React.useEffect(() => {
      setCurrentSrc((src ?? fallbackSrc) ?? undefined);
    }, [src, fallbackSrc]);

    return (
      <img
        ref={ref}
        src={currentSrc}
        className={cn(className)}
        onError={(e) => {
          if (fallbackSrc && currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          }
          onError?.(e);
        }}
        {...props}
      />
    );
  }
);
Image.displayName = 'Image';

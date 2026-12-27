import React from 'react';
import { cn } from '../../lib/cn';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'default' | 'narrow' | 'wide';
}

const SIZE_CLASSES = {
  narrow: 'max-w-4xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
};

export function Container({
  size = 'wide',
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-5 sm:px-8 lg:px-10',
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

import React from 'react';
import { cn } from '../../lib/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  padding?: 'none' | 'md' | 'lg';
  surface?: 'default' | 'elevated' | 'navy';
}

const PADDING_CLASSES = {
  none: '',
  md: 'p-6',
  lg: 'p-7 sm:p-8',
};

const SURFACE_CLASSES = {
  default: 'bg-white',
  elevated: 'bg-[#F8FAFC]',
  navy: 'bg-[#F8FAFC]',
};

/**
 * Clean rectangular Swiss engineering card with thin grey border and subtle hover feedback.
 */
export function Card({
  interactive = false,
  padding = 'md',
  surface = 'default',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-[#E2E8F0] shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all duration-150',
        SURFACE_CLASSES[surface],
        PADDING_CLASSES[padding],
        interactive &&
          'hover:border-[#CBD5E1] hover:shadow-[0_4px_12px_rgba(15,23,42,0.05)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex flex-col gap-2', className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        'font-display text-lg font-semibold tracking-[-0.015em] text-[#0F172A] leading-snug',
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('text-[14.5px] leading-[1.65] text-[#475569]', className)}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mt-4', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

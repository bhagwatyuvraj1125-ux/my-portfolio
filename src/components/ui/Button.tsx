import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';
import { MICRO_TRANSITION } from '../../lib/motion';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}

type NativeButtonProps = BaseButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

type AnchorButtonProps = BaseButtonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
  };

export type ButtonProps = NativeButtonProps | AnchorButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#2563EB] text-white border border-[#2563EB] hover:bg-[#1D4ED8] hover:border-[#1D4ED8] active:bg-[#1E40AF]',
  secondary:
    'bg-[#0F172A] text-white border border-[#0F172A] hover:bg-[#1E293B] hover:border-[#1E293B]',
  outline:
    'bg-white text-[#0F172A] border border-[#CBD5E1] hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-[#F8FAFC]',
  ghost:
    'bg-transparent text-[#475569] border border-transparent hover:text-[#0F172A] hover:bg-[#F1F5F9]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[36px] px-3.5 py-1.5 text-[13px] gap-1.5 rounded-md',
  md: 'min-h-[42px] px-5 py-2.5 text-sm gap-2 rounded-md',
  lg: 'min-h-[46px] px-6 py-3 text-[15px] gap-2.5 rounded-md',
};

export function Button({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center font-medium leading-none whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] disabled:opacity-45 disabled:pointer-events-none select-none',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const content = (
    <>
      {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
    </>
  );

  if (typeof props.href === 'string') {
    const { href, onClick, target, rel, 'aria-label': ariaLabel } = props as AnchorButtonProps;
    return (
      <motion.a
        href={href}
        onClick={onClick}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.99 }}
        transition={MICRO_TRANSITION}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  const {
    type = 'button',
    disabled,
    onClick,
    'aria-label': ariaLabel,
    'aria-expanded': ariaExpanded,
    'aria-controls': ariaControls,
  } = props as NativeButtonProps;

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-controls={ariaControls}
      whileTap={disabled ? undefined : { scale: 0.99 }}
      transition={MICRO_TRANSITION}
      className={classes}
    >
      {content}
    </motion.button>
  );
}

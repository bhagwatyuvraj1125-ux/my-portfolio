import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/cn';
import { fadeUpVariants, VIEWPORT_CONFIG } from '../../lib/motion';

export interface SectionHeaderProps {
  index?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Swiss-inspired editorial section header using dark navy display type and optional numeric index.
 */
export function SectionHeader({
  index,
  title,
  description,
  action,
  align = 'left',
  className,
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_CONFIG}
      variants={fadeUpVariants}
      className={cn(
        'flex flex-col gap-5',
        isCentered
          ? 'items-center text-center mx-auto max-w-2xl'
          : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('flex flex-col gap-2.5', !isCentered && 'max-w-2xl')}>
        {index ? (
          <span className="font-mono tabular-nums text-xs font-medium text-[#2563EB] tracking-wide">
            {index}
          </span>
        ) : null}
        <h2 className="font-display font-semibold tracking-[-0.025em] text-[clamp(1.625rem,2.5vw,2.125rem)] leading-[1.16] text-[#0F172A]">
          {title}
        </h2>
        {description ? (
          <p className="text-[15.5px] leading-[1.68] text-[#475569]">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </motion.div>
  );
}

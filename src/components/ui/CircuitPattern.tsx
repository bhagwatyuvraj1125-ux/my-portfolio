import { useId } from 'react';
import { cn } from '../../lib/cn';

export interface CircuitPatternProps {
  className?: string;
}

/**
 * Restrained geometric drafting-line PCB trace accent for light engineering surfaces.
 * Uses unique gradient IDs via useId() so multiple instances never collide in the DOM.
 */
export function CircuitPattern({ className }: CircuitPatternProps) {
  const uid = useId().replace(/:/g, '');
  const leftId = `traceFadeLeft-${uid}`;
  const rightId = `traceFadeRight-${uid}`;

  return (
    <svg
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none w-full h-full opacity-[0.45]',
        className
      )}
      viewBox="0 0 1200 680"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={leftId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0" />
          <stop offset="45%" stopColor="#CBD5E1" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={rightId} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0" />
          <stop offset="45%" stopColor="#2563EB" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      {/* Left-side geometric routing */}
      <g stroke={`url(#${leftId})`} strokeWidth="1">
        <path d="M0 118 H180 L230 168 H360" />
        <path d="M0 132 H172 L222 182 H340" />
        <path d="M60 520 H210 L262 468 H430" />
      </g>

      {/* Right-side geometric routing */}
      <g stroke={`url(#${rightId})`} strokeWidth="1">
        <path d="M1200 110 H980 L924 166 H770" />
        <path d="M1200 540 H990 L934 484 H740" />
      </g>

      {/* Subtle registration nodes */}
      <g fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" strokeOpacity="0.6">
        <circle cx="360" cy="168" r="2.5" />
        <circle cx="340" cy="182" r="2.5" />
        <circle cx="430" cy="468" r="2.5" />
        <circle cx="770" cy="166" r="2.5" />
        <circle cx="740" cy="484" r="2.5" />
      </g>

      {/* Corner drafting crop marks */}
      <g stroke="#CBD5E1" strokeWidth="1">
        <path d="M40 36 H58 M40 36 V54" />
        <path d="M1160 36 H1142 M1160 36 V54" />
        <path d="M40 644 H58 M40 644 V626" />
        <path d="M1160 644 H1142 M1160 644 V626" />
      </g>
    </svg>
  );
}

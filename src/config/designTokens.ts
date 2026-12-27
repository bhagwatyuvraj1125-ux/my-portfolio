import type { ColorToken, TypeSpecimen } from '../types/portfolio';

export const COLOR_TOKENS: ColorToken[] = [
  {
    name: 'Pure Canvas',
    variable: '--color-canvas',
    hex: '#FFFFFF',
    usage: 'Primary page background (60% budget)',
    group: 'Surface',
  },
  {
    name: 'Light Surface',
    variable: '--color-navy',
    hex: '#F8FAFC',
    usage: 'Alternating band and subtle inset background',
    group: 'Surface',
  },
  {
    name: 'Card Surface',
    variable: '--color-surface',
    hex: '#FFFFFF',
    usage: 'Primary rectangular card and panel container background',
    group: 'Surface',
  },
  {
    name: 'Surface Hover',
    variable: '--color-surface-hover',
    hex: '#F1F5F9',
    usage: 'Interactive hover surfaces, drawers, and subtle highlights',
    group: 'Surface',
  },
  {
    name: 'Hairline Border',
    variable: '--color-line',
    hex: '#E2E8F0',
    usage: 'Default 1px structural divider and card border',
    group: 'Border',
  },
  {
    name: 'Strong Border',
    variable: '--color-line-strong',
    hex: '#CBD5E1',
    usage: 'Hovered card borders and active structural edges',
    group: 'Border',
  },
  {
    name: 'Dark Navy Ink',
    variable: '--color-ink',
    hex: '#0F172A',
    usage: 'Headlines, primary UI labels, high-contrast prose',
    group: 'Ink',
  },
  {
    name: 'Secondary Ink',
    variable: '--color-ink-secondary',
    hex: '#475569',
    usage: 'Body copy, card descriptions, navigation links',
    group: 'Ink',
  },
  {
    name: 'Muted Ink',
    variable: '--color-ink-muted',
    hex: '#64748B',
    usage: 'Metadata separators, captions, structural indexes',
    group: 'Ink',
  },
  {
    name: 'Electric Blue',
    variable: '--color-accent-blue',
    hex: '#2563EB',
    usage: 'Primary call-to-action buttons, links, and active states',
    group: 'Accent',
  },
  {
    name: 'Electric Blue Hover',
    variable: '--color-accent-blue-hover',
    hex: '#1D4ED8',
    usage: 'Pressed and hovered primary accent states',
    group: 'Accent',
  },
  {
    name: 'Blue Soft Tint',
    variable: '--color-accent-blue-soft',
    hex: '#EFF6FF',
    usage: 'Subtle active surface highlight and selection tint',
    group: 'Accent',
  },
];

export const TYPE_SPECIMENS: TypeSpecimen[] = [
  {
    role: 'Display Hero',
    fontFamily: 'Manrope',
    sizeLabel: 'clamp(2.25rem, 4.4vw, 3.75rem)',
    weightLabel: '700 Bold',
    trackingLabel: '-0.03em',
    sample: 'Yuvraj Nandkumar Bhagwat',
    className:
      'font-display font-bold tracking-[-0.03em] text-[clamp(2rem,3.6vw,3rem)] leading-[1.08] text-[#0F172A]',
  },
  {
    role: 'Section Heading',
    fontFamily: 'Manrope',
    sizeLabel: 'clamp(1.625rem, 2.5vw, 2.125rem)',
    weightLabel: '600 SemiBold',
    trackingLabel: '-0.025em',
    sample: 'Engineering Disciplines and Hardware Systems',
    className:
      'font-display font-semibold tracking-[-0.025em] text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.18] text-[#0F172A]',
  },
  {
    role: 'Card Title',
    fontFamily: 'Manrope',
    sizeLabel: '1.125rem (18px)',
    weightLabel: '600 SemiBold',
    trackingLabel: '-0.015em',
    sample: 'Hardware Testing and Validation',
    className:
      'font-display font-semibold tracking-[-0.015em] text-lg leading-[1.3] text-[#0F172A]',
  },
  {
    role: 'Body Copy',
    fontFamily: 'Manrope',
    sizeLabel: '0.9375rem (15px)',
    weightLabel: '400 Regular',
    trackingLabel: '-0.004em',
    sample:
      'Generous whitespace, crisp Swiss alignment, and dark navy ink on pure white surfaces keep technical documentation clear across desktop and mobile viewports.',
    className:
      'font-sans text-[15px] leading-[1.68] text-[#475569] max-w-[65ch]',
  },
  {
    role: 'Technical Mono',
    fontFamily: 'IBM Plex Mono',
    sizeLabel: '0.8125rem (13px)',
    weightLabel: '400 Regular',
    trackingLabel: '0em (tabular-nums)',
    sample: '01 · #FFFFFF · #F8FAFC · #E2E8F0 · #2563EB · 16px / 24px / 32px',
    className: 'font-mono tabular-nums text-[13px] leading-[1.5] text-[#2563EB]',
  },
];

export const SPACING_SCALE = [
  { token: 'space-2', px: 8, note: 'Inline metadata and icon gap' },
  { token: 'space-4', px: 16, note: 'Minimum inner padding and mobile gutter' },
  { token: 'space-6', px: 24, note: 'Standard card padding and grid gap' },
  { token: 'space-8', px: 32, note: 'Header zone spacing and layout separation' },
  { token: 'space-12', px: 48, note: 'Section header to content rhythm' },
  { token: 'space-20', px: 80, note: 'Standard vertical section padding' },
];

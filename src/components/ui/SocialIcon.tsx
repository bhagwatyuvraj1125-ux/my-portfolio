import { Github, Linkedin, Mail } from 'lucide-react';
import type { SocialLink } from '../../types/portfolio';

export interface SocialIconProps {
  id: SocialLink['id'];
  className?: string;
}

/**
 * Crisp unified icon set for Email, LinkedIn, GitHub, and Fiverr.
 */
export function SocialIcon({ id, className = 'h-4 w-4' }: SocialIconProps) {
  if (id === 'linkedin') {
    return <Linkedin className={className} aria-hidden="true" />;
  }
  if (id === 'github') {
    return <Github className={className} aria-hidden="true" />;
  }
  if (id === 'email') {
    return <Mail className={className} aria-hidden="true" />;
  }
  // Clean geometric Fiverr monogram matching Lucide proportions
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M10.2 16.5V10.8c0-1.6.9-2.5 2.5-2.5h1" />
      <path d="M8.7 11.4h4.4" />
      <path d="M15.4 11.4v5.1" />
      <circle cx="15.4" cy="8.4" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

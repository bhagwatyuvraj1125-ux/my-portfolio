import { Github, Linkedin, Mail } from 'lucide-react';
import type { SocialLink } from '../../types/portfolio';

export interface SocialIconProps {
  id: SocialLink['id'];
  className?: string;
}

/**
 * Crisp unified icon set for Email, LinkedIn, and GitHub.
 */
export function SocialIcon({ id, className = 'h-4 w-4' }: SocialIconProps) {
  if (id === 'linkedin') {
    return <Linkedin className={className} aria-hidden="true" />;
  }
  if (id === 'github') {
    return <Github className={className} aria-hidden="true" />;
  }
  return <Mail className={className} aria-hidden="true" />;
}

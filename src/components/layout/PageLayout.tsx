import React from 'react';
import type { RouteSectionId, SocialLink } from '../../types/portfolio';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

export interface PageLayoutProps {
  activeSection?: RouteSectionId;
  socialLinks?: SocialLink[];
  onNavigate?: (id: RouteSectionId, href: string) => void;
  onContactClick?: () => void;
  onSocialClick?: (link: SocialLink) => void;
  children: React.ReactNode;
}

/**
 * Standard page shell shared across all portfolio pages.
 */
export function PageLayout({
  activeSection,
  socialLinks,
  onNavigate,
  onContactClick,
  onSocialClick,
  children,
}: PageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:outline-2 focus:outline-[#0F172A]"
      >
        Skip to main content
      </a>
      <Navbar
        activeSection={activeSection}
        onNavigate={onNavigate}
        onContactClick={onContactClick}
      />
      <main id="main-content" tabIndex={-1} className="flex-1 w-full focus:outline-none">
        {children}
      </main>
      <Footer
        socialLinks={socialLinks}
        onNavigate={onNavigate}
        onSocialClick={onSocialClick}
      />
    </div>
  );
}

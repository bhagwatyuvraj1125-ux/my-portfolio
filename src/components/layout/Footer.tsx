import { SITE_CONFIG } from '../../config/site';
import type { RouteSectionId, SocialLink } from '../../types/portfolio';
import { SocialIcon } from '../ui/SocialIcon';
import { Container } from './Container';

export interface FooterProps {
  socialLinks?: SocialLink[];
  onNavigate?: (id: RouteSectionId, href: string) => void;
  onSocialClick?: (link: SocialLink) => void;
}

/**
 * Minimal engineering portfolio footer with crisp social media icons
 * (Email, LinkedIn, GitHub, Fiverr) and clean site navigation.
 */
export function Footer({
  socialLinks = SITE_CONFIG.socialLinks,
  onNavigate,
  onSocialClick,
}: FooterProps) {
  const year = new Date().getFullYear();

  const handleLinkClick = (href: string) => {
    const cleanId = href.replace('#', '') as RouteSectionId;
    if (onNavigate) {
      onNavigate(cleanId, href);
    }
  };

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
      <Container className="py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Owner identity and social media icons */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <a
              href="#overview"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#overview');
              }}
              className="font-display text-lg font-bold tracking-[-0.025em] text-[#0F172A] w-fit hover:text-[#2563EB] transition-colors"
            >
              {SITE_CONFIG.siteName}
            </a>
            <p className="text-sm font-semibold text-[#0F172A]">
              {SITE_CONFIG.ownerName}
            </p>
            <p className="text-[13px] text-[#475569] leading-relaxed max-w-sm">
              {SITE_CONFIG.professionalTitle}
            </p>

            {/* Social media icon links */}
            <div className="pt-3 flex flex-wrap items-center gap-2.5">
              {socialLinks.map((link) => {
                const isExternal = !link.isPlaceholder && link.id !== 'email';
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    aria-label={link.label}
                    title={link.label}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    onClick={(e) => {
                      if (link.isPlaceholder && onSocialClick) {
                        e.preventDefault();
                        onSocialClick(link);
                      }
                    }}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                  >
                    <SocialIcon id={link.id} className="h-[18px] w-[18px]" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation and discipline link columns */}
          <div className="md:col-span-7 grid grid-cols-2 gap-8">
            {SITE_CONFIG.footerSections.map((section) => (
              <div key={section.heading} className="flex flex-col gap-3">
                <h2 className="font-display text-sm font-semibold text-[#0F172A]">
                  {section.heading}
                </h2>
                <ul className="flex flex-col gap-2">
                  {section.links.map((link) => (
                    <li key={`${section.heading}-${link.label}`}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(link.href);
                        }}
                        className="text-sm text-[#475569] hover:text-[#2563EB] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E2E8F0] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-[13px] text-[#64748B]">
          <p>© {year} {SITE_CONFIG.ownerName}. All rights reserved.</p>
          <p>
            Embedded Systems · PCB Design · IoT Development · Hardware Validation
          </p>
        </div>
      </Container>
    </footer>
  );
}

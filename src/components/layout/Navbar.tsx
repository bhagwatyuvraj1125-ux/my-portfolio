import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { cn } from '../../lib/cn';
import { MICRO_TRANSITION } from '../../lib/motion';
import type { NavItem, RouteSectionId } from '../../types/portfolio';
import { Button } from '../ui/Button';
import { Container } from './Container';

export interface NavbarProps {
  activeSection?: RouteSectionId;
  navItems?: NavItem[];
  onNavigate?: (id: RouteSectionId, href: string) => void;
  onContactClick?: () => void;
}

/**
 * Minimal three-zone Top Bar Contract:
 * [Single-line brand wordmark] — [4-5 single-line nav links] — [1 primary CTA]
 */
export function Navbar({
  activeSection = 'overview',
  navItems = SITE_CONFIG.navItems,
  onNavigate,
  onContactClick,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (item: NavItem) => {
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(item.id, item.href);
    }
  };

  const handlePrimaryAction = () => {
    setMobileOpen(false);
    if (onContactClick) {
      onContactClick();
    } else if (onNavigate) {
      onNavigate('contact', '#contact');
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b bg-white transition-colors duration-150',
        isScrolled ? 'border-[#CBD5E1]' : 'border-[#E2E8F0]'
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick({ id: 'overview', label: 'Overview', href: '#overview' });
            }}
            className="font-display text-[17px] font-bold tracking-[-0.025em] text-[#0F172A] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
          >
            {SITE_CONFIG.brandWordmark}
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-7"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0',
                    isActive
                      ? 'text-[#0F172A]'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={MICRO_TRANSITION}
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[#2563EB]"
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:block">
              <Button variant="primary" size="sm" onClick={handlePrimaryAction}>
                Contact Me
              </Button>
            </div>
            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#CBD5E1] transition-colors shrink-0"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {/* Accessible mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={MICRO_TRANSITION}
            className="md:hidden border-t border-[#E2E8F0] bg-white"
          >
            <Container className="py-4">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item);
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex min-h-[44px] items-center rounded-md px-3 text-[15px] font-medium transition-colors',
                        isActive
                          ? 'bg-[#EFF6FF] text-[#2563EB]'
                          : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                      )}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <div className="mt-3 pt-3 border-t border-[#E2E8F0]">
                  <Button
                    variant="primary"
                    size="md"
                    className="w-full"
                    onClick={handlePrimaryAction}
                  >
                    Contact Me
                  </Button>
                </div>
              </div>
            </Container>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

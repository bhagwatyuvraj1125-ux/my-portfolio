import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  UserRound,
} from 'lucide-react';
import { ENGINEERING_EASE, fadeUpVariants } from '../../lib/motion';
import type { SocialLink } from '../../types/portfolio';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { CircuitPattern } from '../ui/CircuitPattern';
import { SocialIcon } from '../ui/SocialIcon';

export interface HeroSectionProps {
  ownerName: string;
  professionalTitle: string;
  heading: string;
  introduction: string;
  heroBackdropUrl?: string;
  heroBackdropAlt: string;
  profileImageUrl?: string;
  socialLinks: SocialLink[];
  disciplinesSummary: string[];
  onViewProjects: () => void;
  onDownloadResume: () => void;
  onContactMe: () => void;
  onSocialClick: (link: SocialLink) => void;
}

/**
 * Minimal Swiss-inspired engineering hero with generous white space,
 * dark navy typography, electric blue accent, subtle geometric drafting traces,
 * and a clean portrait frame.
 */
export function HeroSection({
  ownerName,
  professionalTitle,
  heading,
  introduction,
  heroBackdropUrl,
  heroBackdropAlt,
  profileImageUrl,
  socialLinks,
  disciplinesSummary,
  onViewProjects,
  onDownloadResume,
  onContactMe,
  onSocialClick,
}: HeroSectionProps) {
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-white"
    >
      {/* Subtle geometric drafting line background */}
      <div className="absolute inset-0 engineering-grid-bg opacity-45 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <CircuitPattern />
      </div>

      <Container className="relative py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          {/* Left column: primary hero typography, CTAs, and social links */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1.5">
              <p className="font-display text-[17px] font-semibold text-[#0F172A] tracking-[-0.015em]">
                {ownerName}
              </p>
              <p className="text-[13.5px] sm:text-sm font-medium text-[#2563EB]">
                {professionalTitle}
              </p>
            </div>

            <h1 className="font-display font-bold tracking-[-0.035em] text-[clamp(2rem,4.6vw,3.9rem)] leading-[1.06] text-[#0F172A] max-w-[16ch]">
              {heading}
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-[#475569] max-w-[54ch]">
              {introduction}
            </p>

            {/* Primary CTA group */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                onClick={onViewProjects}
              >
                View Projects
              </Button>
              <Button
                variant="secondary"
                size="lg"
                leftIcon={<Download className="h-4 w-4" aria-hidden="true" />}
                onClick={onDownloadResume}
              >
                Download Resume
              </Button>
              <Button
                variant="outline"
                size="lg"
                leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
                onClick={onContactMe}
              >
                Contact Me
              </Button>
            </div>

            {/* Social media links row */}
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
              {socialLinks.map((link) => {
                const isExternal = !link.isPlaceholder && link.id !== 'email';
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    onClick={(e) => {
                      if (link.isPlaceholder) {
                        e.preventDefault();
                        onSocialClick(link);
                      }
                    }}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#2563EB] rounded"
                  >
                    <SocialIcon id={link.id} className="h-4 w-4 shrink-0" />
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right column: clean rectangular portrait card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.05, ease: ENGINEERING_EASE }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[380px] overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
              {profileImageUrl && !portraitFailed ? (
                <>
                  <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <img
                      src={profileImageUrl}
                      alt={ownerName}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="px-6 py-4 flex flex-col gap-1 text-center">
                    <p className="font-display text-base font-semibold text-[#0F172A]">
                      {ownerName}
                    </p>
                    <p className="text-[12.5px] font-medium text-[#64748B]">
                      Embedded Systems · PCB · IoT
                    </p>
                  </div>
                </>
              ) : (
                <>
                  {/* Hardware PCB visual banner */}
                  {heroBackdropUrl && !backdropFailed ? (
                    <div className="relative h-28 w-full overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC]">
                      <img
                        src={heroBackdropUrl}
                        alt={heroBackdropAlt}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() => setBackdropFailed(true)}
                        className="h-full w-full object-cover object-center opacity-90"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-white/35 to-transparent"
                        aria-hidden="true"
                      />
                    </div>
                  ) : (
                    <div
                      className="h-28 w-full border-b border-[#E2E8F0] bg-[#F8FAFC] engineering-grid-bg"
                      aria-hidden="true"
                    />
                  )}

                  {/* Profile image placeholder core */}
                  <div className="relative px-7 pb-8 pt-6 flex flex-col items-center text-center">
                    <div className="relative -mt-16 flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center rounded-lg border-4 border-white bg-[#F8FAFC] shadow-[0_1px_4px_rgba(15,23,42,0.08)] overflow-hidden">
                      <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 border border-[#E2E8F0] rounded-md engineering-grid-bg">
                        <span className="relative flex h-12 w-12 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#2563EB]">
                          <UserRound className="h-6 w-6" aria-hidden="true" />
                        </span>
                        <span className="relative font-mono text-[11px] tracking-wider text-[#64748B]">
                          YNB · Portrait
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-1">
                      <p className="font-display text-lg font-semibold text-[#0F172A]">
                        {ownerName}
                      </p>
                      <p className="text-xs text-[#64748B] leading-relaxed">
                        Professional profile image placeholder
                      </p>
                    </div>

                    <div className="mt-5 pt-4 w-full border-t border-[#E2E8F0] flex items-center justify-center gap-3 text-[12.5px] font-medium text-[#64748B]">
                      <span>Embedded Systems</span>
                      <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                      <span>PCB</span>
                      <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                      <span>IoT</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-width discipline bar below split (unboxed text separators) */}
        <div className="mt-16 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-medium text-[#475569]">
          {disciplinesSummary.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-4 whitespace-nowrap">
              <span>{item}</span>
              {idx < disciplinesSummary.length - 1 ? (
                <span className="text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
              ) : null}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_CONFIG,
} from '../../lib/motion';
import type { AboutContent } from '../../types/portfolio';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';

export interface AboutSectionProps {
  ownerName: string;
  professionalTitle: string;
  content: AboutContent;
  onViewSkills: () => void;
  onContactMe: () => void;
}

/**
 * About Me section introducing Yuvraj Nandkumar Bhagwat as an engineer
 * across embedded systems, electronics, PCB design, IoT, and hardware validation.
 */
export function AboutSection({
  ownerName,
  professionalTitle,
  content,
  onViewSkills,
  onContactMe,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      className="scroll-mt-16 py-24 sm:py-28 border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <Container>
        <SectionHeader
          index="01"
          title="About Me"
          description={`${ownerName} · ${professionalTitle}`}
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
          {/* Left column: concise narrative bio */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeUpVariants}
            className="lg:col-span-6 flex flex-col justify-between gap-8"
          >
            <div className="flex flex-col gap-5">
              <h3 className="font-display text-[clamp(1.375rem,2.2vw,1.75rem)] font-semibold tracking-[-0.025em] leading-[1.24] text-[#0F172A]">
                {content.heading}
              </h3>

              <div className="flex flex-col gap-4 text-[15.5px] leading-[1.72] text-[#475569] max-w-[60ch]">
                {content.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                onClick={onViewSkills}
              >
                Explore Technical Skills
              </Button>
              <Button
                variant="outline"
                size="md"
                leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
                onClick={onContactMe}
              >
                Contact Me
              </Button>
            </div>
          </motion.div>

          {/* Right column: structured engineering focus overview */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={staggerContainerVariants}
            className="lg:col-span-6 flex"
          >
            <Card padding="none" className="w-full divide-y divide-[#E2E8F0] overflow-hidden bg-white">
              {content.focusAreas.map((area) => (
                <motion.div
                  key={area.index}
                  variants={staggerItemVariants}
                  className="px-6 py-5 grid grid-cols-1 gap-1.5 sm:grid-cols-12 sm:gap-4 sm:items-baseline hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono tabular-nums text-xs font-medium text-[#2563EB] shrink-0">
                      {area.index}
                    </span>
                    <span className="font-display text-[15.5px] font-semibold text-[#0F172A]">
                      {area.label}
                    </span>
                  </div>
                  <p className="sm:col-span-7 text-[13.5px] leading-[1.6] text-[#475569]">
                    {area.detail}
                  </p>
                </motion.div>
              ))}
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

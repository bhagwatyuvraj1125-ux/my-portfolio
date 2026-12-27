import { motion } from 'framer-motion';
import { Briefcase, Calendar, Download } from 'lucide-react';
import {
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_CONFIG,
} from '../../lib/motion';
import type { ExperienceItem } from '../../types/portfolio';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';

export interface ExperienceSectionProps {
  items: ExperienceItem[];
  onDownloadResume: () => void;
}

/**
 * Company-wise Professional Experience timeline rendered in the Minimal Engineering theme.
 * Displays each company in a separate card with prominent company name, designation,
 * duration, optional department, and exact concise responsibility bullet points.
 */
export function ExperienceSection({
  items,
  onDownloadResume,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="scroll-mt-16 py-24 sm:py-28 border-b border-[#E2E8F0] bg-white"
    >
      <Container>
        <SectionHeader
          index="04"
          title="Professional Experience"
          description="Company-wise engineering training and industry experience."
          action={
            <Button
              variant="secondary"
              size="md"
              leftIcon={<Download className="h-4 w-4" aria-hidden="true" />}
              onClick={onDownloadResume}
            >
              Download Resume
            </Button>
          }
        />

        {/* Corporate vertical timeline */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainerVariants}
          className="mt-14 relative"
        >
          {/* Hairline vertical timeline axis (desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[21px] top-6 bottom-6 w-px bg-[#E2E8F0]"
          />

          <div className="flex flex-col gap-7">
            {items.map((item) => (
              <motion.div
                key={item.id}
                variants={staggerItemVariants}
                className="relative md:pl-16"
              >
                {/* Timeline index marker (no unverified company logos) */}
                <span
                  aria-hidden="true"
                  className="hidden md:flex absolute left-0 top-7 h-11 w-11 items-center justify-center rounded-md border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB]"
                >
                  <Briefcase className="h-[18px] w-[18px]" />
                </span>

                <Card padding="lg" interactive className="flex flex-col gap-5 bg-white">
                  {/* Top row: Company name, designation, department, and duration */}
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#2563EB]">
                        <span className="tabular-nums">{item.index}</span>
                        {item.department ? (
                          <>
                            <span className="text-[#CBD5E1]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#475569] font-sans font-medium">
                              Department: {item.department}
                            </span>
                          </>
                        ) : null}
                      </div>

                      <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#0F172A]">
                        {item.organization}
                      </h3>

                      <p className="text-[15.5px] font-semibold text-[#2563EB]">
                        {item.role}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-[13px] font-mono tabular-nums text-[#0F172A] shrink-0 whitespace-nowrap w-fit">
                      <Calendar className="h-3.5 w-3.5 text-[#2563EB] shrink-0" aria-hidden="true" />
                      <span>{item.period}</span>
                    </div>
                  </div>

                  {/* Optional role summary */}
                  {item.summary ? (
                    <p className="text-[15px] leading-[1.7] text-[#475569] max-w-[70ch]">
                      {item.summary}
                    </p>
                  ) : null}

                  {/* Concise responsibility bullet points */}
                  {item.responsibilities && item.responsibilities.length > 0 ? (
                    <div className="pt-5 border-t border-[#E2E8F0] flex flex-col gap-3">
                      <h4 className="text-xs font-semibold text-[#0F172A] tracking-wide">
                        Responsibilities
                      </h4>
                      <ul className="flex flex-col gap-2.5">
                        {item.responsibilities.map((responsibility) => (
                          <li
                            key={responsibility}
                            className="flex items-start gap-3 text-[15px] leading-[1.6] text-[#334155]"
                          >
                            <span
                              className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#2563EB] shrink-0"
                              aria-hidden="true"
                            />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {/* Optional focus area separators */}
                  {item.focusAreas && item.focusAreas.length > 0 ? (
                    <div className="pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12.5px] text-[#64748B]">
                      {item.focusAreas.map((focus, idx) => (
                        <span key={focus} className="inline-flex items-center gap-3">
                          <span>{focus}</span>
                          {idx < item.focusAreas!.length - 1 ? (
                            <span className="text-[#CBD5E1]" aria-hidden="true">·</span>
                          ) : null}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

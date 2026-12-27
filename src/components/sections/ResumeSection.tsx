import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Download, Eye, FileText } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { fadeUpVariants, VIEWPORT_CONFIG } from '../../lib/motion';
import { triggerPlaceholderResumeDownload } from '../../lib/placeholderPdf';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { SectionHeader } from '../ui/SectionHeader';

export interface ResumeSectionProps {
  onOpenFullPreview: () => void;
}

/**
 * Resume Preview section displaying a crisp paper-style document sheet
 * built strictly from verified portfolio data, with a real placeholder PDF download.
 */
export function ResumeSection({ onOpenFullPreview }: ResumeSectionProps) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    triggerPlaceholderResumeDownload();
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <section
      id="resume"
      className="scroll-mt-16 py-24 sm:py-28 border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <Container>
        <SectionHeader
          index="05"
          title="Resume Preview"
          description="Structured preview generated strictly from your verified portfolio information. A placeholder PDF is provided until you supply your final resume file."
          action={
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="outline"
                size="md"
                leftIcon={<Eye className="h-4 w-4" aria-hidden="true" />}
                onClick={onOpenFullPreview}
              >
                Preview Notes
              </Button>
              <Button
                variant="primary"
                size="md"
                leftIcon={
                  downloaded ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Download className="h-4 w-4" aria-hidden="true" />
                  )
                }
                onClick={handleDownload}
              >
                {downloaded ? 'PDF Downloaded' : 'Download Resume'}
              </Button>
            </div>
          }
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={fadeUpVariants}
          className="mt-12"
        >
          {/* Structured CV sheet preview */}
          <Card
            padding="none"
            className="overflow-hidden border-[#CBD5E1] bg-white max-w-5xl shadow-[0_2px_12px_rgba(15,23,42,0.04)]"
          >
            {/* Document top bar */}
            <div className="px-6 py-3.5 border-b border-[#E2E8F0] bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="inline-flex items-center gap-2 font-mono text-[#475569]">
                <FileText className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                Yuvraj_Nandkumar_Bhagwat_Resume_Placeholder.pdf
              </span>
              <span className="font-mono text-[#B45309]">
                Placeholder PDF
              </span>
            </div>

            {/* CV body */}
            <div className="p-6 sm:p-10 flex flex-col gap-8">
              {/* Header */}
              <div className="pb-6 border-b border-[#E2E8F0] flex flex-col gap-2">
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#0F172A]">
                  {SITE_CONFIG.ownerName}
                </h3>
                <p className="text-sm font-medium text-[#2563EB]">
                  {SITE_CONFIG.professionalTitle}
                </p>
                <p className="pt-2 text-[14.5px] leading-[1.68] text-[#475569] max-w-[70ch]">
                  {SITE_CONFIG.heroIntroduction}
                </p>
              </div>

              {/* Experience summary */}
              <div className="flex flex-col gap-5">
                <h4 className="font-display text-xs font-semibold tracking-wider text-[#2563EB]">
                  EXPERIENCE
                </h4>
                <div className="flex flex-col gap-6">
                  {SITE_CONFIG.experience.map((exp) => (
                    <div key={exp.id} className="flex flex-col gap-2.5">
                      <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                        <p className="font-display text-base font-semibold text-[#0F172A]">
                          {exp.organization}{' '}
                          <span className="font-normal text-[#475569]">
                            · {exp.role}
                            {exp.department ? ` · ${exp.department}` : ''}
                          </span>
                        </p>
                        <span className="font-mono tabular-nums text-xs text-[#64748B] shrink-0">
                          {exp.period}
                        </span>
                      </div>
                      {exp.responsibilities ? (
                        <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-[13.5px] text-[#475569]">
                          {exp.responsibilities.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                className="mt-2 h-1 w-1 rounded-full bg-[#2563EB] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills matrix */}
              <div className="pt-6 border-t border-[#E2E8F0] flex flex-col gap-4">
                <h4 className="font-display text-xs font-semibold tracking-wider text-[#2563EB]">
                  TECHNICAL SKILLS
                </h4>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {SITE_CONFIG.skillCategories.map((cat) => (
                    <div key={cat.id} className="flex flex-col gap-1">
                      <span className="text-[13.5px] font-semibold text-[#0F172A]">
                        {cat.title}
                      </span>
                      <span className="text-[13px] text-[#475569] leading-relaxed">
                        {cat.skills.join(' · ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects list */}
              <div className="pt-6 border-t border-[#E2E8F0] flex flex-col gap-3">
                <h4 className="font-display text-xs font-semibold tracking-wider text-[#2563EB]">
                  ENGINEERING PROJECTS
                </h4>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13.5px] text-[#0F172A]">
                  {SITE_CONFIG.projects.map((project, idx) => (
                    <span key={project.id} className="inline-flex items-center gap-3">
                      <span>
                        {project.title}{' '}
                        <span className="text-[#64748B]">({project.subtitle})</span>
                      </span>
                      {idx < SITE_CONFIG.projects.length - 1 ? (
                        <span className="text-[#CBD5E1]" aria-hidden="true">
                          ·
                        </span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </div>

              {/* Placeholder note for unprovided qualifications */}
              <div className="pt-5 border-t border-[#E2E8F0] flex flex-col gap-1 text-xs text-[#64748B]">
                <span className="font-semibold text-[#475569]">
                  Education, Certifications & Contact Details
                </span>
                <p>
                  No additional employment history, degrees, or certifications are included in this placeholder resume. Replace with your final PDF file when ready.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </Container>
    </section>
  );
}

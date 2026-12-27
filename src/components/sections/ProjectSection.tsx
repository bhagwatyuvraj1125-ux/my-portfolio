import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { ProjectEntry, ProjectSlug } from '../../types/portfolio';
import { cn } from '../../lib/cn';
import {
  staggerContainerVariants,
  staggerItemVariants,
  VIEWPORT_CONFIG,
} from '../../lib/motion';
import { Container } from '../layout/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectCard } from './ProjectCard';

export interface ProjectSectionProps {
  projects: ProjectEntry[];
  onViewProjectDetails: (project: ProjectEntry) => void;
}

/**
 * Engineering project showcase featuring MUKTI, PRAGATI, SHIVTEJ, and SHOONYA AVKASHA.
 */
export function ProjectSection({
  projects,
  onViewProjectDetails,
}: ProjectSectionProps) {
  const [selectedSlug, setSelectedSlug] = useState<ProjectSlug | 'all'>('all');

  const visibleProjects = useMemo(() => {
    if (selectedSlug === 'all') return projects;
    return projects.filter((project) => project.slug === selectedSlug);
  }, [projects, selectedSlug]);

  return (
    <section
      id="projects"
      className="scroll-mt-16 py-24 sm:py-28 border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <Container>
        <SectionHeader
          index="03"
          title="Engineering Projects"
          description="Four major engineering initiatives across hydrogen mobility, rocket testing, motion control, and aerospace prototyping, presented with custom technical engineering illustrations. Actual project photographs can replace each slot anytime."
        />

        {/* Quick project filter tabs */}
        <div
          role="tablist"
          aria-label="Filter major engineering projects"
          className="mt-10 flex items-center gap-1.5 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSlug === 'all'}
            onClick={() => setSelectedSlug('all')}
            className={cn(
              'min-h-[38px] px-4 py-1.5 rounded-md text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border',
              selectedSlug === 'all'
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
            )}
          >
            All Projects ({projects.length})
          </button>
          {projects.map((project) => {
            const isSelected = selectedSlug === project.slug;
            return (
              <button
                key={project.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedSlug(project.slug)}
                className={cn(
                  'min-h-[38px] px-4 py-1.5 rounded-md text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border',
                  isSelected
                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:text-[#0F172A] hover:border-[#CBD5E1]'
                )}
              >
                {project.title}
              </button>
            );
          })}
        </div>

        {/* 2x2 showcase grid on desktop */}
        <motion.div
          key={selectedSlug}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          variants={staggerContainerVariants}
          className={cn(
            'mt-8 grid grid-cols-1 gap-7 items-stretch',
            visibleProjects.length === 1 ? 'max-w-3xl' : 'lg:grid-cols-2'
          )}
        >
          {visibleProjects.map((project) => {
            const originalIndex = projects.findIndex((p) => p.id === project.id);
            return (
              <motion.div
                key={project.id}
                variants={staggerItemVariants}
                className="flex"
              >
                <ProjectCard
                  project={project}
                  index={originalIndex >= 0 ? originalIndex : 0}
                  onViewDetails={onViewProjectDetails}
                />
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}

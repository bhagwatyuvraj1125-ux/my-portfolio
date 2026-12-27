import { ArrowRight } from 'lucide-react';
import type { ProjectEntry } from '../../types/portfolio';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { ProjectCover } from './ProjectCover';

export interface ProjectCardProps {
  project: ProjectEntry;
  index: number;
  onViewDetails: (project: ProjectEntry) => void;
}

/**
 * Clean rectangular engineering project card with CAD/photo cover,
 * unboxed metadata, technologies, technical contributions, and View Details CTA.
 */
export function ProjectCard({
  project,
  index,
  onViewDetails,
}: ProjectCardProps) {
  return (
    <Card
      interactive
      padding="none"
      className="flex flex-col overflow-hidden h-full group bg-white"
    >
      <a
        href={project.routePath}
        onClick={(e) => {
          e.preventDefault();
          onViewDetails(project);
        }}
        className="block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB]"
        aria-label={`Open ${project.title} project details`}
      >
        <ProjectCover
          slug={project.slug}
          title={project.title}
          placeholderPath={project.coverPlaceholderPath}
          imageUrl={project.imageUrl}
          hasRealCoverImage={project.hasRealCoverImage}
          alt={project.imageAlt}
          aspectRatio="16/9"
        />
      </a>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 gap-6">
        <div className="flex flex-col gap-4">
          {/* Quiet unboxed metadata line */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono tabular-nums font-medium text-[#2563EB]">
              {String(index + 1).padStart(2, '0')}
            </span>
            {project.isPlaceholder ? (
              <span className="font-mono text-[#64748B]">Template</span>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#0F172A] leading-tight group-hover:text-[#2563EB] transition-colors">
              <a
                href={project.routePath}
                onClick={(e) => {
                  e.preventDefault();
                  onViewDetails(project);
                }}
              >
                {project.title} – {project.subtitle}
              </a>
            </h3>
            <p className="text-[14.5px] leading-[1.68] text-[#475569]">
              {project.summary}
            </p>
          </div>

          {/* Technologies used (unboxed typographic separators) */}
          <div className="pt-4 border-t border-[#E2E8F0] flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[#0F172A]">
              Technologies Used
            </span>
            <p className="text-[13px] leading-[1.6] text-[#475569]">
              {project.technologies.join(' · ')}
            </p>
          </div>

          {/* My technical contributions */}
          <div className="pt-4 border-t border-[#E2E8F0] flex flex-col gap-2">
            <span className="text-xs font-semibold text-[#0F172A]">
              My Technical Contributions
            </span>
            <ul className="flex flex-col gap-1.5 text-[13.5px] leading-[1.58] text-[#475569]">
              {project.contributions.slice(0, 2).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1 w-1 rounded-full bg-[#2563EB] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer action */}
        <div className="pt-5 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
          <span className="font-mono text-xs text-[#64748B] truncate">
            {project.routePath.replace('#', '')}
          </span>
          <Button
            variant="outline"
            size="sm"
            rightIcon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
            onClick={() => onViewDetails(project)}
          >
            View Details
          </Button>
        </div>
      </div>
    </Card>
  );
}

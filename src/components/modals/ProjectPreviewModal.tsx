import type { ProjectEntry } from '../../types/portfolio';
import { ProjectCover } from '../sections/ProjectCover';
import { Button } from '../ui/Button';
import { ModalShell } from './ModalShell';

export interface ProjectPreviewModalProps {
  project: ProjectEntry | null;
  onClose: () => void;
  onContactClick: () => void;
}

export function ProjectPreviewModal({
  project,
  onClose,
  onContactClick,
}: ProjectPreviewModalProps) {
  return (
    <ModalShell
      open={Boolean(project)}
      onClose={onClose}
      title={project ? `${project.title} – ${project.subtitle}` : 'Project Preview'}
      subtitle={
        project
          ? [project.disciplineLabel, project.status].filter(Boolean).join(' · ')
          : undefined
      }
      maxWidthClass="max-w-2xl"
    >
      {project ? (
        <div className="flex flex-col gap-6">
          <div className="overflow-hidden rounded-md border border-[#E2E8F0]">
            <ProjectCover
              slug={project.slug}
              title={project.title}
              placeholderPath={project.coverPlaceholderPath}
              imageUrl={project.imageUrl}
              hasRealCoverImage={project.hasRealCoverImage}
              alt={project.imageAlt}
              aspectRatio="16/9"
              className="border-b-0"
            />
          </div>

          <p className="text-[15px] leading-[1.68] text-[#475569]">
            {project.summary}
          </p>

          {project.deliverables && project.deliverables.length > 0 ? (
            <div className="pt-4 border-t border-[#E2E8F0] flex flex-col gap-2">
              <p className="text-xs font-semibold text-[#0F172A]">
                Planned Documentation Sections
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#475569]">
                {project.deliverables.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < project.deliverables!.length - 1 ? (
                      <span className="text-[#CBD5E1]" aria-hidden="true">
                        ·
                      </span>
                    ) : null}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          <div className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-[13px] leading-relaxed text-[#475569]">
            {project.documentationNote}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                onClose();
                onContactClick();
              }}
            >
              Inquire About Project
            </Button>
          </div>
        </div>
      ) : null}
    </ModalShell>
  );
}

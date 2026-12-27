import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Mail,
  Pencil,
  RotateCcw,
} from 'lucide-react';
import { PROJECT_DETAILS } from '../../config/projectDetails';
import { cn } from '../../lib/cn';
import { ENGINEERING_EASE, fadeUpVariants } from '../../lib/motion';
import type { ProjectDetailContent, ProjectEntry } from '../../types/portfolio';
import { Container } from '../layout/Container';
import { ModalShell } from '../modals/ModalShell';
import { ProjectCover } from '../sections/ProjectCover';
import { Button } from '../ui/Button';
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/Card';
import { CircuitPattern } from '../ui/CircuitPattern';
import { ProjectGallery } from './ProjectGallery';

export interface ProjectDetailPageProps {
  project: ProjectEntry;
  allProjects: ProjectEntry[];
  onBackToProjects: () => void;
  onSelectProject: (project: ProjectEntry) => void;
  onContactMe: () => void;
}

const TOC_SECTIONS = [
  { id: 'sec-overview', index: '01', label: 'Project Overview' },
  { id: 'sec-objectives', index: '02', label: 'Engineering Objectives' },
  { id: 'sec-contributions', index: '03', label: 'Technical Contributions' },
  { id: 'sec-hardware', index: '04', label: 'Hardware Architecture' },
  { id: 'sec-electronics', index: '05', label: 'Electronics & Components' },
  { id: 'sec-software', index: '06', label: 'Embedded Software' },
  { id: 'sec-comms', index: '07', label: 'Communication Interfaces' },
  { id: 'sec-gallery', index: '08', label: 'Photographs Gallery' },
  { id: 'sec-challenges', index: '09', label: 'Development Challenges' },
  { id: 'sec-outcomes', index: '10', label: 'Verified Outcomes' },
] as const;

interface StoredOverrides {
  summary?: string;
  overviewText?: string;
  objectivesText?: string;
  contributionsText?: string;
  outcomesNote?: string;
}

function getStorageKey(slug: string) {
  return `yuvraj_portfolio_project_draft_${slug}`;
}

export function ProjectDetailPage({
  project,
  allProjects,
  onBackToProjects,
  onSelectProject,
  onContactMe,
}: ProjectDetailPageProps) {
  const baseDetails: ProjectDetailContent = PROJECT_DETAILS[project.slug];

  const [activeSec, setActiveSec] = useState<string>('sec-overview');
  const [editOpen, setEditOpen] = useState(false);
  const [overrides, setOverrides] = useState<StoredOverrides>({});

  // Draft inputs inside edit modal
  const [draftSummary, setDraftSummary] = useState('');
  const [draftOverview, setDraftOverview] = useState('');
  const [draftObjectives, setDraftObjectives] = useState('');
  const [draftContributions, setDraftContributions] = useState('');
  const [draftOutcomesNote, setDraftOutcomesNote] = useState('');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(getStorageKey(project.slug));
      setOverrides(raw ? (JSON.parse(raw) as StoredOverrides) : {});
    } catch {
      setOverrides({});
    }
    setActiveSec('sec-overview');
  }, [project.slug]);

  useEffect(() => {
    const els = TOC_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSec(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [project.slug]);

  const effectiveSummary = overrides.summary ?? project.summary;
  const effectiveOverview = overrides.overviewText
    ? overrides.overviewText.split('\n\n').filter(Boolean)
    : project.technicalOverview;
  const effectiveObjectives = overrides.objectivesText
    ? overrides.objectivesText.split('\n').map((l) => l.trim()).filter(Boolean)
    : baseDetails.objectives;
  const effectiveContributions = overrides.contributionsText
    ? overrides.contributionsText.split('\n').map((l) => l.trim()).filter(Boolean)
    : project.contributions;
  const effectiveOutcomesNote =
    overrides.outcomesNote ?? baseDetails.verifiedOutcomes.note;

  const openEditor = () => {
    setDraftSummary(effectiveSummary);
    setDraftOverview(effectiveOverview.join('\n\n'));
    setDraftObjectives(effectiveObjectives.join('\n'));
    setDraftContributions(effectiveContributions.join('\n'));
    setDraftOutcomesNote(effectiveOutcomesNote);
    setEditOpen(true);
  };

  const saveEditor = () => {
    const next: StoredOverrides = {
      summary: draftSummary.trim() || undefined,
      overviewText: draftOverview.trim() || undefined,
      objectivesText: draftObjectives.trim() || undefined,
      contributionsText: draftContributions.trim() || undefined,
      outcomesNote: draftOutcomesNote.trim() || undefined,
    };
    setOverrides(next);
    try {
      window.localStorage.setItem(getStorageKey(project.slug), JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    setEditOpen(false);
  };

  const resetEditor = () => {
    setOverrides({});
    try {
      window.localStorage.removeItem(getStorageKey(project.slug));
    } catch {
      // Ignore
    }
    setEditOpen(false);
  };

  const exportJson = () => {
    const payload = {
      slug: project.slug,
      title: project.title,
      subtitle: project.subtitle,
      summary: effectiveSummary,
      technicalOverview: effectiveOverview,
      objectives: effectiveObjectives,
      contributions: effectiveContributions,
      hardwareArchitecture: baseDetails.hardwareArchitecture,
      electronicsComponents: baseDetails.electronicsComponents,
      embeddedSoftware: baseDetails.embeddedSoftware,
      communicationInterfaces: baseDetails.communicationInterfaces,
      developmentChallenges: baseDetails.developmentChallenges,
      verifiedOutcomes: {
        ...baseDetails.verifiedOutcomes,
        note: effectiveOutcomesNote,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.slug}-project-content.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const scrollToToc = (id: string) => {
    setActiveSec(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0
      ? allProjects[currentIndex - 1]
      : allProjects[allProjects.length - 1];
  const nextProject =
    currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : allProjects[0];

  const hasLocalEdits = Object.values(overrides).some(Boolean);

  return (
    <article className="bg-white">
      {/* Breadcrumb & quick actions bar */}
      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <Container className="py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-[13px] text-[#475569]">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
              onClick={onBackToProjects}
            >
              Back to Projects
            </Button>
            <span className="hidden sm:inline text-[#CBD5E1]" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline text-[#0F172A] font-semibold">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasLocalEdits ? (
              <span className="text-xs font-mono text-[#2563EB] mr-1">
                Local draft
              </span>
            ) : null}
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Pencil className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={openEditor}
            >
              Edit Content
            </Button>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<Download className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={exportJson}
            >
              Export JSON
            </Button>
          </div>
        </Container>
      </div>

      {/* Project Hero & Cover Schematic */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-white">
        <div
          className="absolute inset-0 engineering-grid-bg opacity-35 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          aria-hidden="true"
        >
          <CircuitPattern />
        </div>

        <Container className="relative py-12 sm:py-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUpVariants}
            className="flex flex-col gap-4 max-w-4xl"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-sm font-medium text-[#2563EB]">
              <span className="font-mono tabular-nums">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#475569]">{project.disciplineLabel}</span>
            </div>

            <h1 className="font-display font-bold tracking-[-0.03em] text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] text-[#0F172A]">
              {project.title} – {project.subtitle}
            </h1>

            <p className="text-[16px] leading-[1.7] text-[#475569] max-w-[66ch]">
              {effectiveSummary}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#64748B]">
              <span>Route: {project.routePath.replace('#', '')}</span>
              <span aria-hidden="true">·</span>
              <span>Cover slot: public{project.coverPlaceholderPath}</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.05, ease: ENGINEERING_EASE }}
            className="mt-9 max-w-4xl overflow-hidden rounded-lg border border-[#E2E8F0] shadow-[0_2px_10px_rgba(15,23,42,0.03)] group"
          >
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
          </motion.div>
        </Container>
      </section>

      {/* Main 10-Section Engineering Case Study Body with Sticky TOC */}
      <Container className="py-12 sm:py-16">
        {/* Mobile horizontal section jump bar */}
        <nav
          aria-label="Project sections"
          className="lg:hidden mb-8 flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-[#E2E8F0]"
        >
          {TOC_SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToToc(item.id)}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer border transition-colors',
                activeSec === item.id
                  ? 'bg-[#2563EB] text-white border-[#2563EB]'
                  : 'bg-white border-[#E2E8F0] text-[#475569]'
              )}
            >
              {item.index}. {item.label}
            </button>
          ))}
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Sticky left-hand TOC */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24">
            <nav
              aria-label="Project documentation contents"
              className="flex flex-col gap-1 border-l border-[#E2E8F0] pl-4"
            >
              <span className="mb-2 text-xs font-semibold text-[#0F172A]">
                Contents
              </span>
              {TOC_SECTIONS.map((item) => {
                const isActive = activeSec === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToToc(item.id)}
                    className={cn(
                      'text-left py-1.5 text-[13px] flex items-center gap-2.5 transition-colors cursor-pointer',
                      isActive
                        ? 'text-[#2563EB] font-semibold'
                        : 'text-[#64748B] hover:text-[#0F172A]'
                    )}
                  >
                    <span className="font-mono tabular-nums text-[11px]">
                      {item.index}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 pt-6 border-t border-[#E2E8F0]">
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                leftIcon={<Mail className="h-4 w-4" aria-hidden="true" />}
                onClick={onContactMe}
              >
                Discuss Project
              </Button>
            </div>
          </aside>

          {/* Right-hand 10 detailed sections */}
          <div className="lg:col-span-9 flex flex-col gap-16">
            {/* 01. Project Overview */}
            <section id="sec-overview" className="scroll-mt-24 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-medium text-[#2563EB]">01</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                  Project Overview
                </h2>
              </div>
              <div className="flex flex-col gap-4 text-[15.5px] leading-[1.72] text-[#475569] max-w-[70ch]">
                {effectiveOverview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            {/* 02. Engineering Objectives */}
            <section
              id="sec-objectives"
              className="scroll-mt-24 pt-12 border-t border-[#E2E8F0] flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-medium text-[#2563EB]">02</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                  Engineering Objectives
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {effectiveObjectives.map((obj, idx) => (
                  <Card key={obj} surface="elevated" className="flex items-start gap-3.5">
                    <span className="font-mono tabular-nums text-xs font-medium text-[#2563EB] mt-0.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-[14px] leading-[1.6] text-[#475569]">
                      {obj}
                    </p>
                  </Card>
                ))}
              </div>
            </section>

            {/* 03. My Technical Contributions */}
            <section
              id="sec-contributions"
              className="scroll-mt-24 pt-12 border-t border-[#E2E8F0] flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-medium text-[#2563EB]">03</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                  My Technical Contributions
                </h2>
              </div>
              <Card padding="none" className="divide-y divide-[#E2E8F0]">
                {effectiveContributions.map((item, idx) => (
                  <div
                    key={item}
                    className="p-5 sm:p-6 flex items-start gap-4"
                  >
                    <span className="font-mono tabular-nums text-xs font-medium text-[#2563EB] mt-1 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <p className="text-[14.5px] leading-[1.65] text-[#475569]">
                      {item}
                    </p>
                  </div>
                ))}
              </Card>
            </section>

            {/* 04. Hardware Architecture */}
            <section
              id="sec-hardware"
              className="scroll-mt-24 pt-12 border-t border-[#E2E8F0] flex flex-col gap-5"
            >
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-medium text-[#2563EB]">04</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                  Hardware Architecture
                </h2>
                <p className="text-[15px] leading-[1.68] text-[#475569] max-w-[70ch]">
                  {baseDetails.hardwareArchitecture.summary}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3 items-stretch">
                {baseDetails.hardwareArchitecture.blocks.map((block) => (
                  <Card key={block.index} className="flex flex-col gap-3">
                    <span className="font-mono tabular-nums text-xs font-medium text-[#2563EB]">
                      {block.index}
                    </span>
                    <CardHeader>
                      <CardTitle className="text-[16.5px]">{block.title}</CardTitle>
                      <CardDescription>{block.detail}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>

            {/* 05. Electronics and Components */}
            <section
              id="sec-electronics"
              className="scroll-mt-24 pt-12 border-t border-[#E2E8F0] flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-medium text-[#2563EB]">05</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                  Electronics and Components
                </h2>
                <p className="text-sm text-[#475569]">
                  Editable bill-of-materials overview. No part numbers or electrical ratings are assumed prior to verification.
                </p>
              </div>
              <Card padding="none" className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                        <th className="py-3.5 px-5 text-xs font-semibold text-[#0F172A]">Subsystem</th>
                        <th className="py-3.5 px-5 text-xs font-semibold text-[#0F172A]">Component / Part</th>
                        <th className="py-3.5 px-5 text-xs font-semibold text-[#0F172A]">Role</th>
                        <th className="py-3.5 px-5 text-xs font-semibold text-[#0F172A]">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {baseDetails.electronicsComponents.map((row) => (
                        <tr key={row.subsystem} className="hover:bg-[#F8FAFC] transition-colors">
                          <td className="py-3.5 px-5 text-sm font-semibold text-[#0F172A] whitespace-nowrap">
                            {row.subsystem}
                          </td>
                          <td className="py-3.5 px-5 font-mono text-[12.5px] text-[#2563EB]">
                            {row.component}
                          </td>
                          <td className="py-3.5 px-5 text-sm text-[#475569]">
                            {row.role}
                          </td>
                          <td className="py-3.5 px-5 text-xs text-[#64748B]">
                            {row.notes}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </section>

            {/* 06. Embedded Software Architecture */}
            <section
              id="sec-software"
              className="scroll-mt-24 pt-12 border-t border-[#E2E8F0] flex flex-col gap-5"
            >
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs font-medium text-[#2563EB]">06</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                  Embedded Software Architecture
                </h2>
                <p className="text-[15px] leading-[1.68] text-[#475569] max-w-[70ch]">
                  {baseDetails.embeddedSoftware.summary}
                </p>
              </div>
              <div className="flex flex-col gap-3">
                {baseDetails.embeddedSoftware.layers.map((layer) => (
                  <Card
                    key={layer.index}
                    surface="elevated"
                    className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-5 sm:items-baseline"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-3">
                      <span className="font-mono tabular-nums text-xs font-medium text-[#2563EB]">
                        {layer.index}
                      </span>
                      <span className="font-display text-[15.5px] font-semibold text-[#0F172A]">
                        {layer.layer}
                      </span>
                    </div>
                    <div className="sm:col-span-3 font-mono text-xs text-[#475569]">
                      {layer.modules}
                    </div>
                    <p className="sm:col-span-5 text-[13.5px] text-[#64748B] leading-relaxed">
                      {layer.responsibility}
                    </p>
                  </Card>
                ))}
              </div>
            </section>

            {/* 07. Communication Interfaces */}
            <section
              id="sec-comms"
              className="scroll-mt-24 pt-12 border-t border-[#E2E8F0] flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-medium text-[#2563EB]">07</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                  Communication Interfaces
                </h2>
              </div>
              <Card padding="none" className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                        <th className="py-3.5 px-5 text-xs font-semibold text-[#0F172A]">Protocol</th>
                        <th className="py-3.5 px-5 text-xs font-semibold text-[#0F172A]">Connected Nodes</th>
                        <th className="py-3.5 px-5 text-xs font-semibold text-[#0F172A]">Direction</th>
                        <th className="py-3.5 px-5 text-xs font-semibold text-[#0F172A]">Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {baseDetails.communicationInterfaces.map((row) => (
                        <tr key={row.protocol} className="hover:bg-[#F8FAFC] transition-colors">
                          <td className="py-3.5 px-5 font-mono text-[13px] font-medium text-[#2563EB] whitespace-nowrap">
                            {row.protocol}
                          </td>
                          <td className="py-3.5 px-5 text-sm font-medium text-[#0F172A]">
                            {row.connectedNodes}
                          </td>
                          <td className="py-3.5 px-5 text-xs font-mono text-[#64748B] whitespace-nowrap">
                            {row.direction}
                          </td>
                          <td className="py-3.5 px-5 text-sm text-[#475569]">
                            {row.purpose}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </section>

            {/* 08. Project Photographs Gallery */}
            <section
              id="sec-gallery"
              className="scroll-mt-24 pt-12 border-t border-[#E2E8F0] flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-medium text-[#2563EB]">08</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                  Project Photographs Gallery
                </h2>
                <p className="text-sm text-[#475569]">
                  Dedicated media placeholders reserved for actual project photographs, schematics, and test setups. Select any slot to open the fullscreen viewer.
                </p>
              </div>
              <ProjectGallery
                projectTitle={project.title}
                slots={project.gallerySlots}
              />
            </section>

            {/* 09. Development Challenges */}
            <section
              id="sec-challenges"
              className="scroll-mt-24 pt-12 border-t border-[#E2E8F0] flex flex-col gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <span className="font-mono text-xs font-medium text-[#2563EB]">09</span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                  Development Challenges
                </h2>
              </div>
              <div className="flex flex-col gap-4">
                {baseDetails.developmentChallenges.map((item) => (
                  <Card key={item.index} className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-mono text-xs font-medium text-[#B45309]">
                        Challenge {item.index}
                      </span>
                      <p className="text-[14.5px] leading-[1.65] text-[#0F172A]">
                        {item.challenge}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1.5 pt-4 border-t border-[#E2E8F0] md:pt-0 md:border-t-0 md:border-l md:pl-6">
                      <span className="font-mono text-xs font-medium text-[#2563EB]">
                        Engineering Approach
                      </span>
                      <p className="text-[14.5px] leading-[1.65] text-[#475569]">
                        {item.mitigation}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </section>

            {/* 10. Verified Project Outcomes */}
            <section
              id="sec-outcomes"
              className="scroll-mt-24 pt-12 border-t border-[#E2E8F0] flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-xs font-medium text-[#2563EB]">10</span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#0F172A]">
                    Verified Project Outcomes
                  </h2>
                </div>
                <span className="text-xs font-mono text-[#B45309]">
                  {baseDetails.verifiedOutcomes.statusLabel}
                </span>
              </div>

              <Card surface="elevated" padding="lg" className="flex flex-col gap-6">
                <p className="text-[14.5px] leading-[1.68] text-[#475569] max-w-[70ch]">
                  {effectiveOutcomesNote}
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-5 border-t border-[#E2E8F0]">
                  {baseDetails.verifiedOutcomes.slots.map((slot) => (
                    <div key={slot.index} className="flex flex-col gap-1.5">
                      <span className="text-xs text-[#64748B] font-mono">
                        {slot.index} · {slot.label}
                      </span>
                      <span className="text-sm font-semibold text-[#0F172A]">
                        {slot.value}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </section>
          </div>
        </div>
      </Container>

      {/* Previous / Next Project Navigation */}
      <section className="py-14 border-t border-[#E2E8F0] bg-[#F8FAFC]">
        <Container>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {prevProject ? (
              <button
                type="button"
                onClick={() => onSelectProject(prevProject)}
                className="text-left rounded-lg border border-[#E2E8F0] bg-white p-5 hover:border-[#2563EB] transition-colors cursor-pointer group flex flex-col gap-1.5"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B] group-hover:text-[#2563EB] transition-colors">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous Project
                </span>
                <span className="font-display text-lg font-semibold text-[#0F172A]">
                  {prevProject.title} – {prevProject.subtitle}
                </span>
              </button>
            ) : null}

            {nextProject ? (
              <button
                type="button"
                onClick={() => onSelectProject(nextProject)}
                className="text-left sm:text-right rounded-lg border border-[#E2E8F0] bg-white p-5 hover:border-[#2563EB] transition-colors cursor-pointer group flex flex-col sm:items-end gap-1.5"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B] group-hover:text-[#2563EB] transition-colors">
                  Next Project
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="font-display text-lg font-semibold text-[#0F172A]">
                  {nextProject.title} – {nextProject.subtitle}
                </span>
              </button>
            ) : null}
          </div>
        </Container>
      </section>

      {/* Local Editable Content Modal */}
      <ModalShell
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title={`Edit ${project.title} Content`}
        subtitle="Changes save locally in your browser. Export JSON anytime to update src/config/projectDetails.ts."
        maxWidthClass="max-w-2xl"
      >
        <div className="flex flex-col gap-4 max-h-[68vh] overflow-y-auto pr-1">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="edit-summary" className="text-xs font-semibold text-[#0F172A]">
              Short Summary
            </label>
            <textarea
              id="edit-summary"
              rows={2}
              value={draftSummary}
              onChange={(e) => setDraftSummary(e.target.value)}
              className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="edit-overview" className="text-xs font-semibold text-[#0F172A]">
              Project Overview (separate paragraphs with a blank line)
            </label>
            <textarea
              id="edit-overview"
              rows={4}
              value={draftOverview}
              onChange={(e) => setDraftOverview(e.target.value)}
              className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="edit-objectives" className="text-xs font-semibold text-[#0F172A]">
              Engineering Objectives (one per line)
            </label>
            <textarea
              id="edit-objectives"
              rows={4}
              value={draftObjectives}
              onChange={(e) => setDraftObjectives(e.target.value)}
              className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="edit-contributions" className="text-xs font-semibold text-[#0F172A]">
              My Technical Contributions (one per line)
            </label>
            <textarea
              id="edit-contributions"
              rows={3}
              value={draftContributions}
              onChange={(e) => setDraftContributions(e.target.value)}
              className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="edit-outcomes" className="text-xs font-semibold text-[#0F172A]">
              Verified Project Outcomes Note
            </label>
            <textarea
              id="edit-outcomes"
              rows={2}
              value={draftOutcomesNote}
              onChange={(e) => setDraftOutcomesNote(e.target.value)}
              className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={resetEditor}
            >
              Reset Defaults
            </Button>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={saveEditor}>
                Save Draft
              </Button>
            </div>
          </div>
        </div>
      </ModalShell>
    </article>
  );
}

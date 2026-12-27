import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { DesignSystemShowcase } from './components/design-system/DesignSystemShowcase';
import { Container, PageLayout } from './components/layout';
import { ContactModal, ResumeModal } from './components/modals';
import { ProjectDetailPage } from './components/pages/ProjectDetailPage';
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  HeroSection,
  ProjectSection,
  ResumeSection,
  SkillsSection,
} from './components/sections';
import type { EditableContactDetails } from './components/sections';
import { Button } from './components/ui';
import { SITE_CONFIG } from './config/site';
import type {
  ProjectEntry,
  ProjectSlug,
  RouteSectionId,
  SocialLink,
} from './types/portfolio';

const HOME_OBSERVED_SECTIONS: RouteSectionId[] = [
  'overview',
  'about',
  'skills',
  'projects',
  'experience',
  'contact',
];

const CONTACT_STORAGE_KEY = 'yuvraj_portfolio_contact_channels';

const EMPTY_CONTACT_DETAILS: EditableContactDetails = {
  email: '',
  linkedin: '',
  github: '',
  fiverr: '',
};

type AppRoute =
  | { view: 'home' }
  | { view: 'design-system' }
  | { view: 'project'; slug: ProjectSlug };

function parseHashRoute(hash: string): AppRoute {
  const clean = hash.replace(/^#/, '');
  if (clean === '/design-system') {
    return { view: 'design-system' };
  }
  const projectMatch = clean.match(/^\/projects\/([a-z0-9-]+)$/i);
  if (projectMatch) {
    const slug = projectMatch[1].toLowerCase();
    const exists = SITE_CONFIG.projects.some((project) => project.slug === slug);
    if (exists) {
      return { view: 'project', slug: slug as ProjectSlug };
    }
  }
  return { view: 'home' };
}

function loadContactDetails(): EditableContactDetails {
  if (typeof window === 'undefined') return EMPTY_CONTACT_DETAILS;
  try {
    const raw = window.localStorage.getItem(CONTACT_STORAGE_KEY);
    if (!raw) return EMPTY_CONTACT_DETAILS;
    const parsed = JSON.parse(raw) as Partial<EditableContactDetails>;
    return {
      email: typeof parsed.email === 'string' ? parsed.email : '',
      linkedin: typeof parsed.linkedin === 'string' ? parsed.linkedin : '',
      github: typeof parsed.github === 'string' ? parsed.github : '',
      fiverr: typeof parsed.fiverr === 'string' ? parsed.fiverr : '',
    };
  } catch {
    return EMPTY_CONTACT_DETAILS;
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : { view: 'home' }
  );
  const [activeSection, setActiveSection] = useState<RouteSectionId>('overview');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [highlightedSocial, setHighlightedSocial] = useState<SocialLink | null>(
    null
  );
  const [contactDetails, setContactDetails] = useState<EditableContactDetails>(
    loadContactDetails
  );

  // Build synchronized socialLinks reflecting editable Email / LinkedIn / GitHub / Fiverr
  const liveSocialLinks: SocialLink[] = useMemo(() => {
    return SITE_CONFIG.socialLinks.map((base) => {
      const value = contactDetails[base.id]?.trim();
      if (!value) return base;
      const href =
        base.id === 'email'
          ? `mailto:${value}`
          : /^https?:\/\//i.test(value)
          ? value
          : `https://${value}`;
      return {
        ...base,
        href,
        isPlaceholder: false,
      };
    });
  }, [contactDetails]);

  const updateContactDetails = (next: EditableContactDetails) => {
    setContactDetails(next);
    try {
      window.localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  };

  const resetContactDetails = () => {
    setContactDetails(EMPTY_CONTACT_DETAILS);
    try {
      window.localStorage.removeItem(CONTACT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  // Sync browser Back/Forward hash route changes
  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      setRoute(next);
      if (next.view === 'project' || next.view === 'design-system') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll spy on homepage
  useEffect(() => {
    if (route.view === 'design-system') {
      setActiveSection('design-system');
      return;
    }
    if (route.view === 'project') {
      setActiveSection('projects');
      return;
    }

    const elements = HOME_OBSERVED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as RouteSectionId);
        }
      },
      { rootMargin: '-22% 0px -58% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  // Sync document title across routes
  useEffect(() => {
    if (route.view === 'project') {
      const project = SITE_CONFIG.projects.find((p) => p.slug === route.slug);
      document.title = project
        ? `${project.title} – ${SITE_CONFIG.siteName}`
        : SITE_CONFIG.siteName;
      return;
    }
    if (route.view === 'design-system') {
      document.title = `Design System – ${SITE_CONFIG.siteName}`;
      return;
    }
    document.title = SITE_CONFIG.siteName;
  }, [route]);

  const navigateToProject = (project: ProjectEntry) => {
    window.location.hash = `/projects/${project.slug}`;
    setRoute({ view: 'project', slug: project.slug });
    setActiveSection('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToHomeSection = (id: RouteSectionId) => {
    if (id === 'design-system') {
      window.location.hash = '/design-system';
      setRoute({ view: 'design-system' });
      setActiveSection('design-system');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const doScroll = () => {
      setActiveSection(id);
      if (id === 'overview') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (route.view !== 'home') {
      window.history.pushState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
      setRoute({ view: 'home' });
      window.setTimeout(doScroll, 70);
    } else {
      doScroll();
    }
  };

  const handleSocialClick = (link: SocialLink) => {
    if (!link.isPlaceholder) {
      window.location.href = link.href;
      return;
    }
    setHighlightedSocial(link);
    setContactModalOpen(true);
  };

  const activeProject =
    route.view === 'project'
      ? SITE_CONFIG.projects.find((p) => p.slug === route.slug) ?? null
      : null;

  return (
    <MotionConfig reducedMotion="user">
      <PageLayout
        activeSection={activeSection}
        socialLinks={liveSocialLinks}
        onNavigate={(id) => scrollToHomeSection(id)}
        onContactClick={() => scrollToHomeSection('contact')}
        onSocialClick={handleSocialClick}
      >
        {route.view === 'home' ? (
          <>
            <HeroSection
              ownerName={SITE_CONFIG.ownerName}
              professionalTitle={SITE_CONFIG.professionalTitle}
              heading={SITE_CONFIG.heroHeading}
              introduction={SITE_CONFIG.heroIntroduction}
              heroBackdropUrl={SITE_CONFIG.heroVisualPath}
              heroBackdropAlt={SITE_CONFIG.heroVisualAlt}
              profileImageUrl={SITE_CONFIG.profileImagePath}
              socialLinks={liveSocialLinks}
              disciplinesSummary={SITE_CONFIG.expertise.map((item) => item.title)}
              onViewProjects={() => scrollToHomeSection('projects')}
              onDownloadResume={() => setResumeModalOpen(true)}
              onContactMe={() => scrollToHomeSection('contact')}
              onSocialClick={handleSocialClick}
            />

            <AboutSection
              ownerName={SITE_CONFIG.ownerName}
              professionalTitle={SITE_CONFIG.professionalTitle}
              content={SITE_CONFIG.about}
              onViewSkills={() => scrollToHomeSection('skills')}
              onContactMe={() => scrollToHomeSection('contact')}
            />

            <SkillsSection categories={SITE_CONFIG.skillCategories} />

            <ProjectSection
              projects={SITE_CONFIG.projects}
              onViewProjectDetails={navigateToProject}
            />

            <ExperienceSection
              items={SITE_CONFIG.experience}
              onDownloadResume={() => setResumeModalOpen(true)}
            />

            <ResumeSection onOpenFullPreview={() => setResumeModalOpen(true)} />

            <ContactSection
              contactDetails={contactDetails}
              onUpdateContactDetails={updateContactDetails}
              onResetContactDetails={resetContactDetails}
            />
          </>
        ) : null}

        {route.view === 'project' && activeProject ? (
          <ProjectDetailPage
            project={activeProject}
            allProjects={SITE_CONFIG.projects}
            onBackToProjects={() => scrollToHomeSection('projects')}
            onSelectProject={navigateToProject}
            onContactMe={() => scrollToHomeSection('contact')}
          />
        ) : null}

        {route.view === 'design-system' ? (
          <div className="bg-white">
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <Container className="py-5 flex items-center justify-between gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => scrollToHomeSection('overview')}
                >
                  Back to Homepage
                </Button>
                <span className="text-xs font-mono text-[#64748B] whitespace-nowrap">
                  {SITE_CONFIG.siteName}
                </span>
              </Container>
            </div>
            <DesignSystemShowcase />
          </div>
        ) : null}
      </PageLayout>

      <ResumeModal
        open={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      <ContactModal
        open={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        highlightedLink={highlightedSocial}
        onJumpToContactSection={() => scrollToHomeSection('contact')}
      />
    </MotionConfig>
  );
}

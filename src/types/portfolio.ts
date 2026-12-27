export type EngineeringDisciplineId =
  | 'embedded-systems'
  | 'pcb-design'
  | 'electronics'
  | 'iot-development'
  | 'hardware-testing'
  | 'aerospace-engineering';

export type RouteSectionId =
  | 'overview'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'design-system'
  | 'contact';

export interface NavItem {
  id: RouteSectionId;
  label: string;
  href: string;
}

export interface ExpertiseArea {
  id: EngineeringDisciplineId;
  index: string;
  title: string;
  summary: string;
  focusAreas: string[];
  iconName: 'Cpu' | 'CircuitBoard' | 'Zap' | 'Wifi' | 'Gauge' | 'Rocket';
}

export type ProjectStatus =
  | 'Preview Slot'
  | 'Planned'
  | 'In Development'
  | 'Completed'
  | 'Archived';

export type ProjectSlug =
  | 'mukti'
  | 'pragati'
  | 'shivtej'
  | 'shoonya-avkasha';

export interface ProjectGallerySlot {
  id: string;
  label: string;
  path: string;
  description: string;
  hasRealImage?: boolean;
}

export interface ProjectComponentRow {
  subsystem: string;
  component: string;
  role: string;
  notes: string;
}

export interface CommunicationInterfaceRow {
  protocol: string;
  connectedNodes: string;
  direction: string;
  purpose: string;
}

export interface SoftwareLayer {
  index: string;
  layer: string;
  modules: string;
  responsibility: string;
}

export interface DiagramNode {
  id: string;
  title: string;
  subtitle: string;
  group: 'power' | 'input' | 'core' | 'output' | 'comms' | 'validation';
  x: number;
  y: number;
  w: number;
  h: number;
  detail: string;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ChallengeItem {
  index: string;
  challenge: string;
  mitigation: string;
}

export interface ProjectDetailContent {
  objectives: string[];
  hardwareArchitecture: {
    summary: string;
    blocks: { index: string; title: string; detail: string }[];
  };
  electronicsComponents: ProjectComponentRow[];
  embeddedSoftware: {
    summary: string;
    layers: SoftwareLayer[];
  };
  communicationInterfaces: CommunicationInterfaceRow[];
  systemDiagram: {
    caption: string;
    nodes: DiagramNode[];
    edges: DiagramEdge[];
  };
  developmentChallenges: ChallengeItem[];
  verifiedOutcomes: {
    statusLabel: string;
    note: string;
    slots: { index: string; label: string; value: string }[];
  };
}

export interface ProjectEntry {
  id: string;
  slug: ProjectSlug;
  routePath: string;
  title: string;
  subtitle: string;
  discipline: EngineeringDisciplineId;
  disciplineLabel: string;
  category: string;
  summary: string;
  technicalOverview: string[];
  year?: string;
  status?: ProjectStatus;
  imageUrl?: string;
  coverPlaceholderPath: string;
  hasRealCoverImage: boolean;
  imageAlt: string;
  technologies: string[];
  contributions: string[];
  deliverables?: string[];
  architectureAreas: {
    index: string;
    title: string;
    detail: string;
  }[];
  gallerySlots: ProjectGallerySlot[];
  documentationNote: string;
  isPlaceholder?: boolean;
  href?: string;
}

export interface SocialLink {
  id: 'email' | 'linkedin' | 'github' | 'fiverr';
  label: string;
  href: string;
  isPlaceholder: boolean;
  hint: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  department?: string;
  period: string;
  summary?: string;
  responsibilities?: string[];
  focusAreas?: string[];
  isPlaceholder?: boolean;
}

export interface ColorToken {
  name: string;
  variable: string;
  hex: string;
  usage: string;
  group: 'Surface' | 'Border' | 'Ink' | 'Accent' | 'Semantic';
}

export interface TypeSpecimen {
  role: string;
  fontFamily: string;
  sizeLabel: string;
  weightLabel: string;
  trackingLabel: string;
  sample: string;
  className: string;
}

export type SkillCategoryId =
  | 'embedded-systems'
  | 'electronics'
  | 'testing'
  | 'software';

export interface SkillCategory {
  id: SkillCategoryId;
  index: string;
  title: string;
  description: string;
  iconName: 'Cpu' | 'CircuitBoard' | 'Gauge' | 'Code2';
  skills: string[];
}

export interface AboutContent {
  heading: string;
  paragraphs: string[];
  focusAreas: {
    index: string;
    label: string;
    detail: string;
  }[];
}

export interface SiteConfig {
  siteName: string;
  brandWordmark: string;
  ownerName: string;
  professionalTitle: string;
  heroHeading: string;
  heroIntroduction: string;
  heroVisualPath: string;
  heroVisualAlt: string;
  profileImagePath?: string;
  resumeUrl: string;
  resumeIsPlaceholder: boolean;
  navItems: NavItem[];
  socialLinks: SocialLink[];
  footerSections: {
    heading: string;
    links: { label: string; href: string }[];
  }[];
  about: AboutContent;
  skillCategories: SkillCategory[];
  expertise: ExpertiseArea[];
  projects: ProjectEntry[];
  experience: ExperienceItem[];
  contactFormEndpoint: string;
  contactNote: string;
}

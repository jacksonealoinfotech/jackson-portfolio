export type SocialKey = 'github' | 'linkedin' | 'whatsapp' | 'email';

export interface SocialLink {
  key: SocialKey;
  label: string;
  href: string;
  handle: string;
}

export interface NavItem {
  id: string; // matches the section id
  label: string;
}

/* ───────────── Stats ───────────── */
export interface Stat {
  label: string;
  /** `null` hides the stat — never fill this with a guess. */
  value: number | null;
  suffix?: string;
}

/* ───────────── Skills ───────────── */
export type SkillCategoryId = 'mobile' | 'frontend' | 'backend' | 'tools';

export interface Skill {
  name: string;
  /** 1–3 character symbol shown on the "element" tile */
  symbol: string;
  /** Brand-ish tint used for the glow (hex) */
  color: string;
  note?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  description: string;
  skills: Skill[];
}

/* ───────────── Projects ───────────── */
export type ProjectCategory = 'mobile' | 'web' | 'backend' | 'fullstack';

/** Which built-in mockup to draw when no screenshot is provided */
export type PreviewKind =
  | 'phone-library'
  | 'phone-chat'
  | 'phone-shop'
  | 'browser-dashboard'
  | 'browser-landing'
  | 'terminal-api';

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  year?: string;
  summary: string;
  description: string;
  tech: string[];
  features: string[];
  role: string;
  /** Optional: path in /public, e.g. "/images/projects/library.png". Replaces the mockup. */
  image?: string;
  preview: PreviewKind;
  /** Accent pair used by the mockup and the case-study page */
  accent: [string, string];
  links: {
    github?: string;
    live?: string;
    /** Google Play Store listing URL */
    playStore?: string;
  };
  featured?: boolean;
  /** Optional long-form case-study content */
  caseStudy?: {
    challenge?: string;
    approach?: string;
    outcome?: string;
  };
}

/* ───────────── Experience ───────────── */
export type TimelineKind = 'work' | 'internship' | 'milestone' | 'education';

export interface TimelineEntry {
  kind: TimelineKind;
  position: string;
  organization: string;
  duration: string;
  location?: string;
  summary: string;
  responsibilities: string[];
  contributions?: string[];
  tech: string[];
}

/* ───────────── Services / Workflow / AI ───────────── */
export interface Service {
  id: string;
  title: string;
  description: string;
  tags: string[];
  visual: 'mobile' | 'web' | 'api' | 'ui';
}

export interface WorkflowStep {
  title: string;
  description: string;
  detail: string[];
}

export interface AICapability {
  title: string;
  description: string;
}

/* ───────────── GitHub ───────────── */
export interface RepoHighlight {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  href?: string;
  stars?: number;
  topics?: string[];
}

export interface Contribution {
  title: string;
  repo: string;
  description: string;
  href?: string;
}

/* ───────────── Testimonials ───────────── */
export interface Testimonial {
  quote: string;
  name: string;
  designation: string;
  organization: string;
  avatar?: string;
  href?: string;
}

import type {
  AICapability,
  Contribution,
  RepoHighlight,
  Service,
  Stat,
  Testimonial,
  WorkflowStep,
} from '@/features/portfolio/types';

import { allSkills } from './skills';

/* ───────────────────────── About ───────────────────────── */
export const about = {
  intro:
    "I'm a Software Developer passionate about transforming ideas into practical digital products. I work across mobile, web, and backend development, building applications that combine thoughtful user experiences with reliable engineering. I enjoy exploring modern technologies, solving real-world problems, and continuously improving the way software is designed and developed.",
  pillars: [
    {
      title: 'Philosophy',
      text: 'Software should be useful first. I favour clear architecture and readable code over cleverness, because products live much longer than their first release.',
    },
    {
      title: 'Problem solving',
      text: 'I start from the problem, not the stack — understand the users and constraints, break the work into small verifiable steps, then pick the tools that fit.',
    },
    {
      title: 'Always learning',
      text: 'From Flutter to FastAPI to AI-assisted workflows, I keep exploring new tools and keep the ones that genuinely make products better.',
    },
  ],
};

/**
 * Stats: values are derived from your data where possible.
 * ✏️ `null` hides a stat — set real numbers, never estimates.
 */
/** Totals across all completed work, including projects not showcased below. */
const completed = { flutter: 6, react: 3, next: 2 };

export const stats: Stat[] = [
  { label: 'Projects completed', value: completed.flutter + completed.react + completed.next },
  { label: 'Flutter apps', value: completed.flutter },
  { label: 'React & Next.js sites', value: completed.react + completed.next },
  { label: 'Technologies', value: allSkills.length, suffix: '+' },
]

/* ───────────────────────── Services ───────────────────────── */
export const services: Service[] = [
  {
    id: '01',
    title: 'Mobile Application Development',
    description:
      'Building responsive, reliable, and user-friendly mobile applications using Flutter.',
    tags: ['Flutter', 'Dart', 'Firebase', 'BLoC'],
    visual: 'mobile',
  },
  {
    id: '02',
    title: 'Web Application Development',
    description:
      'Developing modern, scalable, and responsive web applications using React and Next.js.',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
    visual: 'web',
  },
  {
    id: '03',
    title: 'Backend & API Development',
    description:
      'Building REST APIs, backend services, authentication systems, and application integrations using FastAPI.',
    tags: ['Python', 'FastAPI', 'REST', 'Auth'],
    visual: 'api',
  },
  {
    id: '04',
    title: 'UI Implementation & Integration',
    description:
      'Transforming designs into polished interfaces and integrating them with backend services.',
    tags: ['Figma → Code', 'Animation', 'API wiring'],
    visual: 'ui',
  },
];

/* ───────────────────────── Workflow ───────────────────────── */
export const workflow: WorkflowStep[] = [
  {
    title: 'Understand',
    description: 'Understand the problem and requirements.',
    detail: ['Who is it for?', 'What does success look like?', 'Constraints & scope'],
  },
  {
    title: 'Plan',
    description: 'Choose the architecture and technology stack.',
    detail: ['Data model', 'Architecture layers', 'Stack & trade-offs'],
  },
  {
    title: 'Design',
    description: 'Plan the interface and user experience.',
    detail: ['User flows', 'Wireframes', 'Component inventory'],
  },
  {
    title: 'Develop',
    description: 'Build clean, modular, maintainable code.',
    detail: ['Small, reviewable commits', 'Typed interfaces', 'Reusable components'],
  },
  {
    title: 'Integrate',
    description: 'Connect APIs, services, and external systems.',
    detail: ['REST APIs', 'Auth & sessions', 'Third-party services'],
  },
  {
    title: 'Test & Deliver',
    description: 'Test, debug, optimize, and deliver the product.',
    detail: ['Automated & manual tests', 'Performance pass', 'Release & handover'],
  },
];

/* ───────────────────────── AI-assisted development ───────────────────────── */
export const aiCapabilities: AICapability[] = [
  {
    title: 'AI-assisted coding',
    description: 'Pair-programming with AI for boilerplate and repetitive patterns.',
  },
  {
    title: 'Code generation & refactoring',
    description: 'Drafting and restructuring code that I then review and own.',
  },
  {
    title: 'Debugging assistance',
    description: 'Narrowing down hypotheses faster when tracing tricky bugs.',
  },
  {
    title: 'Architecture exploration',
    description: 'Comparing approaches and trade-offs before committing.',
  },
  {
    title: 'Development productivity',
    description: 'Docs, tests and scaffolding done faster, with fewer context switches.',
  },
  {
    title: 'Rapid prototyping',
    description: 'Turning ideas into clickable prototypes to validate early.',
  },
];

export const aiPrinciples = [
  'I review, understand and test every line before it ships.',
  "Fundamentals first — AI speeds up engineering, it doesn't replace it.",
  'Sensitive code and data stay out of third-party tools.',
];

/* ───────────────────────── GitHub (static fallback) ───────────────────────── */
/** Shown when the live GitHub API is unavailable (e.g. rate-limited). */
export const repoHighlights: RepoHighlight[] = [
  {
    name: 'cineflorafilms',
    description: 'SEO-first Next.js website for a Tamil wedding photography and cinema studio.',
    language: 'TypeScript',
    languageColor: '#3178C6',
    href: 'https://github.com/jacksonealoinfotech/cineflorafilms',
    topics: ['nextjs', 'seo', 'client-work'],
  },
  {
    name: 'valentine_portfolio',
    description: 'React portfolio website for a brand strategist and UX researcher.',
    language: 'TypeScript',
    languageColor: '#3178C6',
    href: 'https://github.com/jacksonealoinfotech/valentine_portfolio',
    topics: ['react', 'portfolio', 'client-work'],
  },
  {
    name: 'next-base-template',
    description: 'Next.js base template for starting new projects.',
    language: 'TypeScript',
    languageColor: '#3178C6',
    href: 'https://github.com/jacksonealoinfotech/next-base-template',
    topics: ['nextjs', 'template'],
  },
  {
    name: 'buzzer-app-flutter',
    description: 'Buzzer mobile app built with Flutter.',
    language: 'Dart',
    languageColor: '#00B4AB',
    href: 'https://github.com/jacksonealoinfotech/buzzer-app-flutter',
    topics: ['flutter'],
  },
];

/** ✏️ Only list genuine merged contributions. Empty = section block hidden. */
export const contributions: Contribution[] = [];

/* ───────────────────────── Testimonials ───────────────────────── */
/**
 * ✏️ Only add genuine testimonials (with permission). While this list is
 * empty the section shows an invitation instead of fake reviews.
 */
export const testimonials: Testimonial[] = [];

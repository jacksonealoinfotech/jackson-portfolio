/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — your personal details live here.
 *  Everything marked  ✏️  is placeholder content: replace it.
 * ─────────────────────────────────────────────────────────────
 */
import type { SocialLink } from '@/features/portfolio/types';

const githubUsername: string = 'jacksonealoinfotech';
const linkedinSlug = 'jackson-26b793322';
const email = 'jackycnaa@gmail.com';
/** Phone in international format, digits only (country code + number) — used for WhatsApp. */
const phone = '919344091532';
const phoneDisplay = '+91 93440 91532';

const DEFAULT_ENQUIRY = "Hi! I came across your portfolio and I'd like to discuss a project.";

/** Build a WhatsApp chat link, optionally with a pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${phone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const siteConfig = {
  name: 'Jackson',
  firstName: 'Jackson',
  lastName: '', // add a surname here to show it as a second line in the hero
  initials: 'J', // used for the logo mark
  role: 'Software Developer',
  headline: 'Building Digital Experiences That Make an Impact.',
  altHeadline: ['From Idea to Interface.', 'From Code to Product.'],
  intro:
    'I design and build mobile apps with Flutter, web applications with React and Next.js, and the backend services that power them with FastAPI — taking products from a rough idea to something people can actually use.',
  tagline: 'Mobile, web & backend — engineered end to end.',
  description:
    'Software Developer building mobile applications, web applications and backend systems with Flutter, React, Next.js and FastAPI.',
  url: import.meta.env.VITE_SITE_URL ?? window.location.origin,
  email,
  phone: phoneDisplay,
  whatsapp: whatsappLink(DEFAULT_ENQUIRY),
  location: 'Nagercoil, Tamil Nadu, India',
  timezone: 'IST (UTC+5:30)',
  availability: {
    available: true as boolean, // ✏️ toggles the green status dot
    label: 'Open to Flutter & software developer roles',
    unavailableLabel: 'Not looking right now — say hi anyway',
  },
  /** Put your CV at /public/resume.pdf, or set this to null to hide the buttons. */
  resumeUrl: '/Jackson-Flutter-Developer-Resume.pdf' as string | null,
  /** Put a photo at /public/images/profile.jpg and set the path here. null = monogram portrait. */
  avatar: null as string | null,
  github: {
    username: githubUsername,
    url: `https://github.com/${githubUsername}`,
    /**
     * Live GitHub data is fetched only when this is true AND the username is real.
     * Set GITHUB_TOKEN in .env.local to also show the contribution calendar.
     */
    live: true as boolean,
  },
  keywords: [
    'Software Developer',
    'Flutter Developer',
    'React Developer',
    'Next.js',
    'FastAPI',
    'Mobile App Development',
    'Web Development',
    'Portfolio',
  ],
} as const;

export const socialLinks: SocialLink[] = [
  {
    key: 'github',
    label: 'GitHub',
    href: `https://github.com/${githubUsername}`,
    handle: `@${githubUsername}`,
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    href: `https://www.linkedin.com/in/${linkedinSlug}`,
    handle: `in/${linkedinSlug}`,
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    href: whatsappLink(DEFAULT_ENQUIRY),
    handle: phoneDisplay,
  },
  { key: 'email', label: 'Email', href: `mailto:${email}`, handle: email },
];

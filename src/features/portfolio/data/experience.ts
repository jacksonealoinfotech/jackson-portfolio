import type { TimelineEntry } from '@/features/portfolio/types';

/**
 * ─────────────────────────────────────────────────────────────
 *  EXPERIENCE TIMELINE — newest first (from LinkedIn).
 *  `kind` controls the badge: work | internship | milestone | education
 * ─────────────────────────────────────────────────────────────
 */
export const experience: TimelineEntry[] = [
  {
    kind: 'work',
    position: 'Flutter Developer',
    organization: 'ALO Info-Tech · Full-time',
    duration: 'Jul 2026 — Present',
    location: 'Nagercoil, Tamil Nadu · On-site',
    summary:
      'Building production Flutter apps for clients, from architecture through to Google Play release.',
    responsibilities: [
      'Structure apps with a feature-first Clean Architecture',
      'Manage state with BLoC and networking with Dio',
      'Apply OWASP Mobile security practices',
    ],
    contributions: [
      'Shipped Four Plus, an agri-commerce app live on Google Play',
      'Built ALO Team Chat, the company’s internal real-time messaging app, on WebSockets and published it on Google Play',
      'Built ALO Library, a library app for students, live on Google Play',
    ],
    tech: ['Flutter', 'Dart', 'BLoC', 'Dio', 'WebSocket', 'Clean Architecture'],
  },
  {
    kind: 'work',
    position: 'Flutter Developer',
    organization: 'Nexsofture · Full-time',
    duration: 'Jun 2025 — Mar 2026',
    location: 'Nagercoil, Tamil Nadu · On-site',
    summary:
      'Worked on end-to-end Flutter application development, independently handling the complete app lifecycle.',
    responsibilities: [
      'Owned apps from requirement understanding to production release',
      'Built features, UI and API integrations in Flutter and Dart',
      'Managed code and releases with Git',
    ],
    tech: ['Flutter', 'Dart', 'Git'],
  },
  {
    kind: 'work',
    position: 'Flutter Developer',
    organization: 'Self-employed',
    duration: 'Jun 2024 — May 2025',
    location: 'Nagercoil, Tamil Nadu',
    summary: 'Worked independently on Flutter mobile app development.',
    responsibilities: [
      'Built mobile app features with Flutter and Dart',
      'Integrated Firebase services, including authentication and Cloud Firestore',
    ],
    tech: ['Flutter', 'Dart', 'Cloud Firestore', 'OAuth', 'Firebase'],
  },
];

/** First role's start date — drives the "years" counter. */
const careerStart = new Date(2024, 5, 1); // Jun 2024

/** Whole years since the first role, computed once when the site loads. */
export const yearsBuilding = Math.floor(
  (Date.now() - careerStart.getTime()) / (365.25 * 24 * 60 * 60 * 1000),
);
